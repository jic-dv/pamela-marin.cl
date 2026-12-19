import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

/** Espera a que React hidrate (red en reposo) antes de interactuar: evita clics previos a la hidratacion. */
async function ready(page: Page) {
  await page.waitForLoadState("networkidle");
}

async function expectNoAxeViolations(page: Page) {
  // La aparicion en cascada oculta lo que aun no entra en pantalla: se muestra todo para medir el estado final.
  await page.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((node) => node.setAttribute("data-revealed", "instant")));
  // Las animaciones de entrada dejan opacidad parcial: axe debe medir el estado final.
  // Las infinitas (spinners, halo de disponibilidad) no terminan nunca: solo se esperan las finitas.
  // Los botones flotantes entran con una transicion tras el scroll: se da tiempo a que arranque antes de esperarla.
  await page.waitForTimeout(400);
  // allSettled: una animacion cancelada (elemento reemplazado) rechaza su promesa con AbortError.
  await page.evaluate(() =>
    Promise.allSettled(
      document
        .getAnimations()
        .filter((a) => a.timeline instanceof DocumentTimeline && a.effect?.getComputedTiming().iterations !== Infinity)
        .map((a) => a.finished),
    ),
  );
  // data-decorative: capas puramente decorativas (gradientes sobre fotos) que axe no puede medir.
  const results = await new AxeBuilder({ page }).exclude("[data-decorative]").analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
}

test.describe("home", () => {
  test("estructura, SEO y seguridad", async ({ page, request }) => {
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);

    // Un solo h1 y landmarks reales.
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("main")).toHaveCount(1);
    await expect(page.locator("header").first()).toBeVisible();
    await expect(page.locator("footer")).toBeVisible();

    const title = await page.title();
    expect(title.length).toBeGreaterThanOrEqual(50);
    expect(title.length).toBeLessThanOrEqual(60);
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(description?.length ?? 0).toBeGreaterThanOrEqual(140);
    expect(description?.length ?? 0).toBeLessThanOrEqual(160);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /^http:\/\/localhost:3100\/?$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "es-CL");

    // JSON-LD valido y coherente con lo visible.
    const jsonLd = JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent()) ?? "{}");
    const list = jsonLd["@graph"].find((node: { "@type": string }) => node["@type"] === "ItemList");
    expect(list.numberOfItems).toBe(12);

    // El HTML inicial ya trae el listado (sin depender de JS).
    const html = await (await request.get("/")).text();
    // El total y su texto (partido en dos para acortarlo en el telefono) van en el HTML.
    expect(html.replace(/<!-- -->|<[^>]+>/g, "").replace(/\s+/g, " ")).toContain("12 propiedades encontradas");

    const headers = response?.headers() ?? {};
    expect(headers["content-security-policy"]).toMatch(/script-src 'self' 'nonce-[^']+' 'strict-dynamic'/);
    expect(headers["content-security-policy"]).not.toContain("'unsafe-inline'");
    expect(headers["strict-transport-security"]).toContain("preload");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["cross-origin-opener-policy"]).toBe("same-origin");
    expect(headers["x-powered-by"]).toBeUndefined();
  });

  test("sin errores de consola ni respuestas 4xx/5xx", async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (message) => {
      if (["error", "warning"].includes(message.type())) problems.push(`${message.type()}: ${message.text()}`);
    });
    page.on("response", (response) => {
      if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
    });
    await page.goto("/");
    await ready(page);
    await page.waitForLoadState("networkidle");
    expect(problems).toEqual([]);
  });

  test("filtros: tipo y presupuesto persisten en la URL y se pueden quitar", async ({ page }) => {
    await page.goto("/");
    await ready(page);
    await page.getByRole("combobox", { name: /Tipo/ }).click();
    await page.getByRole("option", { name: /Terreno/ }).click();
    await page.locator("#inicio").getByRole("button", { name: /^Precio/ }).click();
    await page.getByRole("dialog", { name: "Rango de precio" }).getByLabel("Hasta").fill("50000000");
    await page.getByRole("button", { name: "Buscar" }).click();

    // Navegacion real con el servidor: con la suite en paralelo puede tardar mas que el plazo por defecto.
    await expect(page).toHaveURL(/\?tipo=terreno&max=50000000#propiedades$/, { timeout: 15_000 });
    await expect(page.getByRole("status").filter({ hasText: "encontrada" })).toHaveText("1 propiedad encontrada");

    // Deep link: el estado vive en la URL y vuelve a los controles.
    await page.reload();
    await expect(page.getByRole("status").filter({ hasText: "encontrada" })).toHaveText("1 propiedad encontrada");
    await expect(page.getByRole("combobox", { name: /Tipo/ })).toContainText("Terreno");

    // El chip quita el presupuesto; la pestaña "Todas" quita el tipo.
    await page.getByRole("list", { name: "Filtros activos" }).getByRole("link").click();
    // Navegacion real con el servidor: con la suite en paralelo puede tardar mas que el plazo por defecto.
    await expect(page).toHaveURL(/\?tipo=terreno#propiedades$/, { timeout: 15_000 });
    await page.getByRole("navigation", { name: "Tipo de propiedad" }).getByRole("link", { name: /Todas/ }).click();
    await expect(page.getByRole("status").filter({ hasText: "encontradas" })).toHaveText("12 propiedades encontradas", { timeout: 15_000 });
  });

  test("filtros sin resultados muestran un estado vacio accionable", async ({ page }) => {
    await page.goto("/?tipo=departamento&ciudad=valdivia#propiedades");
    await expect(page.getByText("Ninguna propiedad coincide con esa búsqueda")).toBeVisible();
    await expect(page.getByRole("link", { name: "Quitar filtros" }).first()).toBeVisible();
  });

  test("parametros invalidos en la URL se descartan sin romper la pagina", async ({ page }) => {
    const response = await page.goto("/?tipo=../../etc&max=1&dorm=99&orden=x&pagina=-3");
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("status").filter({ hasText: "encontradas" })).toHaveText("12 propiedades encontradas");
  });

  test("buscar muestra spinner en el control pulsado e indicador en la lista", async ({ page }) => {
    // Se retrasa la respuesta del servidor para poder observar el estado "buscando".
    await page.route(/tipo=terreno/, async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 900));
      await route.continue();
    });
    await page.goto("/");
    await ready(page);
    const tab = page.getByRole("navigation", { name: "Tipo de propiedad" }).getByRole("link", { name: /Terreno/ });
    await tab.click();

    await expect(page.getByRole("status").filter({ hasText: "Buscando propiedades" })).toBeVisible();
    await expect(tab).toHaveAttribute("aria-busy", "true");
    await expect(page.getByRole("status").filter({ hasText: "2 propiedades encontradas" })).toBeVisible();
    await expect(page.getByRole("status").filter({ hasText: "Buscando propiedades" })).toBeHidden({ timeout: 15_000 });
    await expect(tab).not.toHaveAttribute("aria-busy", "true");
  });

  test("el spinner reemplaza el icono o el numero del control pulsado, sin sumarse al lado", async ({ page }) => {
    // Respuesta retrasada para observar el estado de carga.
    await page.route(/(pagina=2|tipo=casa)/, async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 900));
      await route.continue();
    });
    await page.goto("/");
    await ready(page);

    const pageTwo = page.getByRole("navigation", { name: "Paginación del listado" }).getByRole("link", { name: "2", exact: true });
    const width = (await pageTwo.boundingBox())?.width;
    await pageTwo.click();
    await expect(pageTwo).toHaveAttribute("aria-busy", "true");
    await expect(pageTwo.locator(".animate-spin")).toHaveCount(1);
    await expect(pageTwo.locator("span.opacity-0")).toHaveText("2");
    // "Siguiente" apunta al mismo destino, pero solo gira el control pulsado.
    await expect(page.locator("#propiedades a[aria-busy='true']")).toHaveCount(1);
    expect((await pageTwo.boundingBox())?.width).toBe(width);
    await expect(page).toHaveURL(/pagina=2/, { timeout: 15_000 });

    const tab = page.getByRole("navigation", { name: "Tipo de propiedad" }).getByRole("link", { name: /Casa/ });
    const icons = await tab.locator("svg").count();
    await tab.click();
    await expect(tab).toHaveAttribute("aria-busy", "true");
    await expect(tab.locator(".animate-spin")).toHaveCount(1);
    await expect(tab.locator("svg")).toHaveCount(icons - 1);
  });

  test("precio en UF con minimo y maximo desde la barra del listado", async ({ page }) => {
    await page.goto("/");
    await ready(page);
    const toolbar = page.getByRole("region", { name: "Controles del listado" });
    const menu = toolbar.getByRole("button", { name: /^Precio/ });
    await menu.click();
    const form = page.getByRole("form", { name: "Filtrar por precio" });
    await form.getByText("UF", { exact: true }).first().click();
    await form.getByLabel("Desde").fill("9000");
    await form.getByLabel("Hasta").fill("3000");
    await expect(form.getByRole("status")).toContainText("intercambiamos");
    await form.getByRole("button", { name: "Aplicar precio" }).click();
    // El rango invertido se corrige y la URL queda compartible.
    await expect(page).toHaveURL(/moneda=uf&min=3000&max=9000/, { timeout: 15_000 });
    await expect(page.getByRole("list", { name: "Filtros activos" }).getByRole("link")).toContainText("UF 3.000 - UF 9.000");
    // El panel se cierra al terminar y al reabrirlo conserva el rango.
    await expect(form).toBeHidden({ timeout: 15_000 });
    await expect(menu).toContainText("UF 3.000 - UF 9.000");
    await menu.click();
    await expect(form.getByLabel("Desde")).toHaveValue("3.000");
  });

  test("precio del buscador: atajos, resumen y cierre con Escape", async ({ page }) => {
    await page.goto("/");
    await ready(page);
    const trigger = page.locator("#inicio").getByRole("button", { name: /^Precio/ });
    await trigger.click();
    const panel = page.getByRole("dialog", { name: "Rango de precio" });
    const box = await panel.boundingBox();
    const viewport = page.viewportSize();
    expect(box && viewport && box.x >= 0 && box.x + box.width <= viewport.width).toBe(true);
    await panel.getByText("UF", { exact: true }).first().click();
    await panel.getByRole("button", { name: /Hasta UF 6\.?000/ }).click();
    await expect(trigger).toContainText("Hasta UF");
    await expectNoAxeViolations(page);
    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test("barra superior: sin foto y Contacto solo lleva al formulario", async ({ page }, testInfo) => {
    await page.goto("/");
    await ready(page);
    // A la vista solo el logo: la foto de la corredora no se repite en la barra.
    await expect(page.locator("header img").filter({ visible: true })).toHaveCount(1);
    test.skip(testInfo.project.name === "mobile", "El boton del header es de pantallas anchas");
    const contact = page.locator("header").getByRole("link", { name: "Contacto" }).last();
    // El logo no se anima: solo lleva al inicio.
    const logo = page.locator("header").getByRole("link", { name: "Pamela Marín Propiedades, inicio" });
    await logo.hover();
    await expect(logo.locator("img")).toHaveCSS("scale", "none");
    await expect(logo.locator("img")).toHaveCSS("transition-duration", "0s");
    await contact.click();
    await expect(page).toHaveURL(/#contacto$/);
    await expect(page.locator("#contacto")).toBeInViewport();
  });

  test("desplegable de filtros: teclado, seleccion y cierre al hacer clic fuera", async ({ page, isMobile }) => {
    await page.goto("/");
    await ready(page);
    const zona = page.getByRole("combobox", { name: /Zona/ });
    await zona.focus();
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("listbox")).toBeVisible();
    await expect(zona).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("listbox")).toBeHidden();
    await expect(zona).not.toContainText("Todas las zonas");

    await zona.click();
    await expect(page.getByRole("listbox")).toBeVisible();
    // La lista no se sale de la pantalla en ningun ancho.
    const box = await page.getByRole("listbox").boundingBox();
    const viewport = page.viewportSize();
    expect(box && viewport && box.x >= 0 && box.x + box.width <= viewport.width).toBe(true);
    await page.mouse.click(5, isMobile ? 300 : 400);
    await expect(page.getByRole("listbox")).toBeHidden();
  });

  test("las opciones se desplazan dentro de la lista sin mover la pagina", async ({ page }) => {
    await page.goto("/");
    await ready(page);
    const zona = page.getByRole("combobox", { name: /Zona/ });
    // El buscador esta bajo el retrato: se lleva a la vista sin desplazamiento suave antes de medir.
    await zona.evaluate((el: HTMLElement) => {
      el.scrollIntoView({ block: "center", behavior: "instant" });
      el.focus({ preventScroll: true });
    });
    const before = await page.evaluate(() => window.scrollY);
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("End");
    const list = page.getByRole("listbox");
    await expect.poll(() => list.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
    expect(await page.evaluate(() => window.scrollY)).toBe(before);
    // La barra queda dentro del panel redondeado: la lista no es la que recorta.
    expect(await list.evaluate((el) => getComputedStyle(el.parentElement as Element).overflow)).toBe("hidden");
  });

  test("a11y (axe) con el desplegable abierto", async ({ page }) => {
    await page.goto("/");
    await ready(page);
    await page.getByRole("combobox", { name: /Zona/ }).click();
    await expect(page.getByRole("listbox")).toBeVisible();
    await expectNoAxeViolations(page);
  });

  test("la navegacion tiene iconos y el logo es un enlace al inicio", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === "mobile", "La barra en pildora es de escritorio; en movil hay menu");
    await page.goto("/");
    const navLinks = page.getByRole("navigation", { name: "Principal" }).getByRole("link");
    await expect(navLinks).toHaveCount(3);
    for (let i = 0; i < 3; i += 1) await expect(navLinks.nth(i).locator("svg")).toHaveCount(1);
    await expect(page.getByRole("link", { name: "Contacto" }).first().locator("svg")).toHaveCount(1);
    const logoLink = page.getByRole("link", { name: "Pamela Marín Propiedades, inicio" }).first();
    await expect(logoLink).toHaveAttribute("href", "/");
    await expect(logoLink.locator("img")).toHaveCount(1);
  });

  test("menu movil: abre con iconos y tarjeta de la corredora, cierra con Escape y al elegir un enlace", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile", "El menu es solo de movil");
    await page.goto("/");
    await ready(page);
    const toggle = page.getByRole("button", { name: "Abrir menú" });
    await toggle.click();

    const menu = page.getByRole("navigation", { name: "Secciones del sitio", exact: true });
    await expect(menu).toBeVisible();
    await expect(menu.getByRole("link")).toHaveCount(7); // 4 secciones + WhatsApp, llamar y correo
    for (const name of ["Propiedades", "Nosotros", "Servicios", "Contacto"]) await expect(menu.getByRole("link", { name })).toBeVisible();
    await expect(menu.getByRole("link", { name: "Propiedades" }).locator("svg")).toHaveCount(2);
    await expect(menu).toContainText("Pamela Marín Propiedades");
    await expect(menu).toContainText("Atiende hasta las 18:00 pm");
    // Pantalla completa, sin salirse a lo ancho, y el contenido de atras queda inerte.
    const box = await menu.boundingBox();
    const viewport = page.viewportSize();
    expect(box && viewport && box.x === 0 && Math.round(box.width) === viewport.width && Math.round(box.y + box.height) === viewport.height).toBe(true);
    await expect(page.locator("main")).toHaveAttribute("inert", "");
    await expectNoAxeViolations(page);

    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(page.locator("main")).not.toHaveAttribute("inert", "");
    await expect(page.getByRole("button", { name: "Abrir menú" })).toBeFocused();

    await toggle.click();
    await menu.getByRole("link", { name: "Servicios" }).click();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(/#servicios$/);
  });

  test("equivalente CLP/UF en las tarjetas cuando la API publica responde", async ({ page, request }) => {
    const api = await request.get("https://open.er-api.com/v6/latest/CLF", { timeout: 8000 }).catch(() => null);
    test.skip(!api?.ok(), "API publica de la UF no disponible desde este entorno");
    await page.goto("/");
    // Las propiedades en pesos muestran su equivalente en UF y las que estan en UF, su equivalente en pesos.
    await expect(page.locator("#propiedades article", { hasText: "≈ UF" }).first()).toBeVisible();
    await expect(page.locator("#propiedades article", { hasText: "≈ $" }).first()).toBeVisible();
  });

  test("cada tarjeta indica Venta, Arriendo o Arriendo temporal, con su periodo", async ({ page }) => {
    await page.goto("/?por=12#propiedades");
    const cards = page.locator("#propiedades article");
    await expect(cards).toHaveCount(12);
    for (let i = 0; i < 12; i += 1) {
      await expect(cards.nth(i).getByText(/^(Venta|Arriendo|Arriendo temporal)$/)).toHaveCount(1);
    }
    // Las tarjetas ya no llevan la etiqueta "Destacada".
    await expect(page.getByText("Destacada", { exact: true })).toHaveCount(0);
    await expect(cards.filter({ has: page.getByText("Arriendo", { exact: true }) }).first()).toContainText("al mes");
    await expect(cards.filter({ has: page.getByText("Arriendo temporal", { exact: true }) }).first()).toContainText("por noche");
  });

  test("toda la tarjeta, incluida la flecha, abre la ficha", async ({ page }) => {
    await page.goto("/");
    await ready(page);
    const card = page.locator("#propiedades article").first();
    await card.scrollIntoViewIfNeeded();
    const arrow = card.locator("[data-card-arrow]");
    await arrow.scrollIntoViewIfNeeded();
    const box = await arrow.boundingBox();
    if (!box) throw new Error("sin flecha");
    const href = await card.getByRole("link").getAttribute("href");
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await expect(page).toHaveURL(new RegExp(`${href}$`), { timeout: 15_000 });
  });

  test("panel Busca tu Propiedad: buscador libre sin tildes, chip y estado vacio", async ({ page }) => {
    await page.goto("/");
    await ready(page);
    const deck = page.getByRole("region", { name: "Controles del listado" });
    await expect(deck.getByRole("heading", { name: "Busca tu Propiedad" })).toBeVisible();
    const input = deck.getByRole("searchbox", { name: /Buscar por cualquier dato/ });
    await input.scrollIntoViewIfNeeded();
    await input.fill("pucon");
    await expect(page).toHaveURL(/\?q=pucon$/, { timeout: 15_000 });
    await expect(deck.getByRole("status").filter({ hasText: "encontrada" })).toContainText("1 propiedad encontrada");
    await expect(page.locator("#propiedades article")).toHaveCount(1);
    // El campo conserva el foco mientras se filtra.
    await expect(input).toBeFocused();
    await input.fill("castillo medieval");
    await input.press("Enter");
    await expect(page.getByText("Ninguna propiedad coincide con esa búsqueda")).toBeVisible({ timeout: 15_000 });
    await page.getByRole("list", { name: "Filtros activos" }).getByRole("link").click();
    await expect(deck.getByRole("status").filter({ hasText: "encontrada" })).toContainText("12 propiedades encontradas", { timeout: 15_000 });
    await expect(input).toHaveValue("");
  });

  test("filtro de operacion: ajusta los tipos y limpia el precio y el tipo que no calzan", async ({ page }) => {
    await page.goto("/?tipo=terreno&max=100000000#propiedades");
    await ready(page);
    const operations = page.getByRole("navigation", { name: "Tipo de operación" });
    const status = page.getByRole("status").filter({ hasText: /encontrada/ });
    const types = page.getByRole("navigation", { name: "Tipo de propiedad" });

    await operations.getByRole("link", { name: /^Arriendo temporal/ }).click();
    await expect(page).toHaveURL(/\/\?op=arriendo-temporal#propiedades$/, { timeout: 15_000 });
    await expect(status).toHaveText("2 propiedades encontradas");
    await expect(page.locator("#propiedades article").filter({ hasText: "por noche" })).toHaveCount(2);
    await expect(types.getByRole("link", { name: /Todas/ })).toContainText("2");
    await expect(types.getByRole("link", { name: /Terreno/ })).toContainText("0");
    await expect(operations.getByRole("link", { name: /^Arriendo temporal/ })).toHaveAttribute("aria-current", "true");

    await operations.getByRole("link", { name: /^Venta/ }).click();
    await expect(status).toHaveText("8 propiedades encontradas", { timeout: 15_000 });
    await operations.getByRole("link", { name: /^Todas/ }).click();
    await expect(status).toHaveText("12 propiedades encontradas", { timeout: 15_000 });
    await expect(page).toHaveURL(/\/#propiedades$/);
  });

  test("barra de busqueda: desplegables de zona y orden", async ({ page }) => {
    await page.goto("/#propiedades");
    await ready(page);
    const toolbar = page.getByRole("region", { name: "Controles del listado" });
    const zone = toolbar.getByRole("button", { name: /^Zona/ });
    const zones = toolbar.getByRole("group", { name: "Opciones de zona" });
    await expect(zones).toBeHidden();
    await zone.click();
    await expect(zone).toHaveAttribute("aria-expanded", "true");
    // El panel cabe en la pantalla, tambien en el telefono.
    const box = await zones.boundingBox();
    const viewport = page.viewportSize();
    expect(box && viewport && box.x >= 0 && box.x + box.width <= viewport.width).toBe(true);
    await page.waitForTimeout(300);
    await expectNoAxeViolations(page);
    await zones.getByRole("link", { name: /Pucón/ }).click();
    await expect(page).toHaveURL(/ciudad=pucon/, { timeout: 15_000 });
    await expect(toolbar.getByRole("status").filter({ hasText: "encontrada" })).toContainText("1 propiedad encontrada", { timeout: 15_000 });
    await expect(zones).toBeHidden();
    await expect(zone).toContainText("Pucón");

    const order = page.getByRole("button", { name: /^Ordenar por/ });
    const orders = page.getByRole("group", { name: "Opciones de ordenar por" });
    await order.click();
    await expect(orders).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(orders).toBeHidden();
    await expect(order).toBeFocused();
    await order.click();
    await toolbar.getByRole("heading", { name: "Busca tu Propiedad" }).click();
    await expect(orders).toBeHidden();
  });

  test("cambio de vista: grilla, lista y mapa", async ({ page }) => {
    const wide = (page.viewportSize()?.width ?? 0) >= 1024;
    await page.goto("/#propiedades");
    await ready(page);
    const views = page.getByRole("navigation", { name: "Vista del listado" });
    const cards = page.locator("#propiedades article");
    const place = async (index: number) => (await cards.nth(index).boundingBox()) ?? { x: -1, y: -1 };
    await expect(views.getByRole("link", { name: "Grilla" })).toHaveAttribute("aria-current", "true");
    if (wide) {
      await cards.first().scrollIntoViewIfNeeded();
      // Las tres primeras tarjetas comparten fila (se espera a que termine la aparicion en cascada).
      await expect.poll(async () => Math.abs((await place(0)).y - (await place(2)).y)).toBeLessThan(2);
    }

    await views.getByRole("link", { name: "Lista" }).click();
    await expect(page).toHaveURL(/vista=lista/, { timeout: 15_000 });
    await expect(page.locator('#propiedades ul[data-view="lista"]')).toBeVisible({ timeout: 15_000 });
    await expect.poll(async () => Math.abs((await place(0)).x - (await place(1)).x)).toBeLessThan(2);

    await views.getByRole("link", { name: "Mapa" }).click();
    await expect(page).toHaveURL(/vista=mapa/, { timeout: 15_000 });
    // En el telefono el mapa queda mas abajo y carga al acercarse.
    await page.locator("#propiedades").getByText("Mapa de OpenStreetMap").scrollIntoViewIfNeeded({ timeout: 15_000 });
    await expect(page.getByRole("region", { name: /Mapa con 12 propiedades/ })).toBeVisible({ timeout: 15_000 });

    await views.getByRole("link", { name: "Grilla" }).click();
    await expect(page).toHaveURL(/\/#propiedades$/, { timeout: 15_000 });
  });

  test("mapa: pines con foto, grupos que se acercan y tarjeta de la propiedad", async ({ page }) => {
    await page.goto("/?ciudad=pucon&vista=mapa#propiedades");
    await ready(page);
    await page.locator("#propiedades").getByText("Mapa de OpenStreetMap").scrollIntoViewIfNeeded();
    const map = page.getByRole("region", { name: /Mapa con 1 propiedades/ });
    await map.scrollIntoViewIfNeeded();
    const pin = map.locator(".hx-pin");
    await expect(pin).toHaveCount(1, { timeout: 15_000 });
    await expect(pin.locator("img")).toHaveAttribute("src", /_next\/image/);

    // Abre con el teclado: la tarjeta trae foto, titulo, direccion y precio, y se cierra con Escape.
    await pin.focus();
    await page.keyboard.press("Enter");
    const card = map.locator(".hx-popup");
    await expect(card.getByRole("img", { name: /Foto principal/ })).toBeVisible();
    await expect(card).toContainText("Pucón, La Araucanía");
    await expect(card).toContainText("$");
    await expect(card.getByRole("button", { name: "Cerrar la tarjeta" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(card).toHaveCount(0);

    await page.goto("/?vista=mapa#propiedades");
    await ready(page);
    await page.locator("#propiedades").getByText("Mapa de OpenStreetMap").scrollIntoViewIfNeeded();
    const all = page.getByRole("region", { name: /Mapa con 12 propiedades/ });
    await all.scrollIntoViewIfNeeded();
    const group = all.locator(".hx-pin", { has: page.locator(".hx-pin-group") }).first();
    await expect(group.locator(".hx-pin-body")).toBeVisible({ timeout: 15_000 });
    const before = await all.locator(".hx-pin").count();
    // Con tantas propiedades los pines cercanos se agrupan y al elegir el grupo el mapa se acerca.
    expect(before).toBeLessThan(12);
    await group.focus();
    await page.keyboard.press("Enter");
    await expect.poll(async () => all.locator(".hx-pin:not(:has(.hx-pin-group))").count(), { timeout: 15_000 }).toBeGreaterThan(0);
    await page.waitForTimeout(600);
    const single = all.locator(".hx-pin:not(:has(.hx-pin-group))").first();
    await single.focus();
    await page.keyboard.press("Enter");
    const link = all.locator(".hx-popup").getByRole("link", { name: "Ver ficha" });
    await expect(link).toBeFocused();
    await page.waitForTimeout(400);
    await expectNoAxeViolations(page);
    const href = (await link.getAttribute("href")) ?? "";
    expect(href).toMatch(/^\/propiedades\//);
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(new RegExp(`${href}$`), { timeout: 15_000 });
  });

  test("columna de filtros avanzados: conteos, opciones sin resultados y limpiar", async ({ page }) => {
    test.skip((page.viewportSize()?.width ?? 0) < 1024, "La columna lateral es de pantallas anchas");
    await page.goto("/#propiedades");
    await ready(page);
    const side = page.getByRole("complementary", { name: "Filtros avanzados" });
    const status = page.getByRole("status").filter({ hasText: /encontrada/ });
    const baths = side.getByRole("list", { name: "Baños mínimos" });
    await expect(page.getByRole("button", { name: "Filtros avanzados" })).toBeHidden();

    await baths.scrollIntoViewIfNeeded();
    const before = await page.evaluate(() => window.scrollY);
    await baths.getByRole("link", { name: "2+" }).click();
    await expect(page).toHaveURL(/banos=2/, { timeout: 15_000 });
    await expect(baths.getByRole("link", { name: "2+" })).toHaveAttribute("aria-current", "true", { timeout: 15_000 });
    // Filtrar desde la columna no mueve la pagina.
    expect(Math.abs((await page.evaluate(() => window.scrollY)) - before)).toBeLessThan(5);

    const features = side.getByRole("list", { name: "Características", exact: true });
    await features.getByRole("link").first().click();
    await expect(page).toHaveURL(/car=/, { timeout: 15_000 });
    await expect(page.getByRole("list", { name: "Filtros activos" }).getByRole("link")).toHaveCount(2, { timeout: 15_000 });
    const found = Number((await status.textContent())?.match(/\d+/)?.[0]);
    expect(found).toBeGreaterThan(0);
    expect(found).toBeLessThan(12);

    // Las superficies parten plegadas y se despliegan con una transicion.
    const land = side.getByRole("button", { name: "Superficie de terreno" });
    const landList = side.getByRole("list", { name: "Superficie de terreno mínima" });
    await expect(land).toHaveAttribute("aria-expanded", "false");
    await expect(landList).toBeHidden();
    await land.click();
    await expect(landList).toBeVisible();
    await expect(land).toHaveAttribute("aria-expanded", "true");
    const panel = page.locator(`[id="${await land.getAttribute("aria-controls")}"]`);
    await expect(panel).toHaveCSS("transition-property", /grid-template-rows/);
    await land.click();
    await expect(landList).toBeHidden();
    await land.click();
    await page.waitForTimeout(300);
    await expectNoAxeViolations(page);

    await side.getByRole("link", { name: "Limpiar" }).click();
    await expect(status).toHaveText("12 propiedades encontradas", { timeout: 15_000 });
    await expect(page).toHaveURL(/\/#propiedades$/);

    // Una combinacion imposible queda deshabilitada: no es un enlace.
    await page.goto("/?tipo=terreno#propiedades");
    await expect(baths.getByRole("link", { name: "2+" })).toHaveCount(0);
    await expect(baths).toContainText("sin resultados");
  });

  test("panel de filtros avanzados en pantallas angostas", async ({ page }) => {
    test.skip((page.viewportSize()?.width ?? 0) >= 1024, "El panel es de pantallas angostas");
    await page.goto("/#propiedades");
    await ready(page);
    const trigger = page.getByRole("button", { name: "Filtros avanzados" });
    const sheet = page.getByRole("dialog", { name: /Filtros avanzados/ });
    await expect(sheet).toHaveCount(0);
    await trigger.click();
    await expect(sheet).toBeVisible();
    await page.waitForTimeout(400);
    await expectNoAxeViolations(page);

    await sheet.getByRole("list", { name: "Dormitorios mínimos" }).getByRole("link", { name: "3+" }).click();
    await expect(page).toHaveURL(/dorm=3/, { timeout: 15_000 });
    // El panel sigue abierto para elegir mas; el boton anuncia cuantas quedan.
    const apply = sheet.getByRole("button", { name: /^Ver \d+ propiedad/ });
    await expect(apply).not.toHaveText(/Ver 12 /, { timeout: 15_000 });
    await apply.click();
    await expect(sheet).toHaveCount(0);
    await expect(page.locator("#resultados")).toBeInViewport();
    await expect(page.getByRole("list", { name: "Filtros activos" })).toContainText("3+ dormitorios");

    await trigger.click();
    await page.keyboard.press("Escape");
    await expect(sheet).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });

  test("tarjetas: recorrer las fotos sin entrar a la ficha", async ({ page }) => {
    await page.goto("/#propiedades");
    await ready(page);
    const card = page.locator("#propiedades article").first();
    await card.scrollIntoViewIfNeeded();
    await expect(card.locator("img")).toHaveCount(1);
    await card.locator('a[aria-hidden="true"]').hover();
    // Al acercarse a la foto se piden solo las vecinas.
    await expect(card.locator("img")).toHaveCount(3);
    // La foto ampliada no invade a la vecina: cada diapositiva la recorta.
    await expect(card.locator("ul > li").first()).toHaveCSS("overflow", "hidden");
    const next = card.getByRole("button", { name: "Foto siguiente" });
    await next.click();
    await expect(card).toContainText("2 / 8");
    await card.getByRole("button", { name: "Foto anterior" }).click();
    await card.getByRole("button", { name: "Foto anterior" }).click();
    await expect(card).toContainText("8 / 8");
    await expect(page).toHaveURL(/\/#propiedades$/);
    // La foto sigue llevando a la ficha.
    const href = (await card.locator("h3 a").getAttribute("href")) ?? "";
    await card.locator('a[aria-hidden="true"]').click({ position: { x: 150, y: 90 } });
    await expect(page).toHaveURL(new RegExp(`${href}$`), { timeout: 15_000 });
    // La ficha muestra la fecha de publicacion.
    await expect(page.locator("article header")).toContainText(/Publicado: \d{1,2} [a-z]{3,4}\. \d{4}/);
  });

  test("la foto llega hasta el filo de la tarjeta, en grilla, lista y mapa", async ({ page }) => {
    // Distancia entre la foto y los bordes superior, izquierdo y derecho de su tarjeta.
    const gaps = (card: string, media: string) =>
      page
        .locator(card)
        .first()
        .evaluate((node, selector) => {
          const outer = node.getBoundingClientRect();
          const inner = node.querySelector(selector)!.getBoundingClientRect();
          return [inner.top - outer.top, inner.left - outer.left, outer.right - inner.right].map((value) => Math.round(value * 10) / 10);
        }, media);

    await page.goto("/#propiedades");
    await ready(page);
    await page.locator("#propiedades article").first().scrollIntoViewIfNeeded();
    // Se espera a que termine la aparicion en cascada antes de medir.
    await expect.poll(() => gaps("#propiedades article", "[data-card-media]")).toEqual([0, 0, 0]);

    await page.goto("/?vista=lista#propiedades");
    const [top, left] = await gaps("#propiedades article", "[data-card-media]");
    expect([top, left]).toEqual([0, 0]);

    await page.goto("/?ciudad=pucon&vista=mapa#propiedades");
    await ready(page);
    await page.locator("#propiedades").getByText("Mapa de OpenStreetMap").scrollIntoViewIfNeeded();
    const pin = page.locator(".hx-pin");
    await expect(pin).toHaveCount(1, { timeout: 15_000 });
    await pin.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator(".hx-popup article img")).toBeVisible();
    await expect.poll(() => gaps(".hx-popup .leaflet-popup-content-wrapper", "article > div")).toEqual([0, 0, 0]);
  });

  test("filtros compactos en pantallas angostas: la primera propiedad aparece pronto y la barra queda fija", async ({ page }) => {
    test.skip((page.viewportSize()?.width ?? 0) >= 1024, "Disposicion de pantallas angostas");
    await page.goto("/?tipo=terreno#propiedades");
    await ready(page);
    const toolbar = page.getByRole("region", { name: "Controles del listado" });
    const trigger = page.getByRole("button", { name: "Filtros avanzados" });
    expect((await toolbar.boundingBox())?.height).toBeLessThan(330);
    // La opcion elegida queda a la vista aunque este al final de la fila deslizable.
    const chosen = toolbar.getByRole("navigation", { name: "Tipo de propiedad" }).getByRole("link", { name: /Terreno/ });
    await expect
      .poll(async () => {
        const box = await chosen.boundingBox();
        return !!box && box.x >= 0 && box.x + box.width <= 375;
      })
      .toBe(true);

    // Filtrar desde la barra no mueve la pagina.
    await trigger.scrollIntoViewIfNeeded();
    const before = await page.evaluate(() => window.scrollY);
    await toolbar.getByRole("navigation", { name: "Tipo de propiedad" }).getByRole("link", { name: /Todas/ }).click();
    await expect(page.getByRole("status").filter({ hasText: "encontradas" })).toContainText("12 propiedades", { timeout: 15_000 });
    expect(Math.abs((await page.evaluate(() => window.scrollY)) - before)).toBeLessThan(5);

    // La primera propiedad esta a menos de 560 px del inicio de la seccion.
    const top = async (selector: string) => (await page.locator(selector).first().boundingBox())?.y ?? 0;
    await expect.poll(async () => (await top("#propiedades article")) - (await top("#propiedades"))).toBeLessThan(560);

    // Al recorrer los resultados quedan a mano filtros, orden y vista.
    await page.locator("#propiedades article").nth(3).scrollIntoViewIfNeeded();
    await expect(trigger).toBeInViewport();
    await expect(page.getByRole("button", { name: /^Ordenar por/ })).toBeInViewport();
    await expect(page.getByRole("navigation", { name: "Vista del listado" })).toBeInViewport();

    // Sin desplazamiento horizontal en el telefono mas angosto ni en tablet.
    for (const width of [320, 768, 820]) {
      await page.setViewportSize({ width, height: 800 });
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
    }
    // El panel no genera un segundo desplazamiento fuera de su cuerpo.
    await trigger.click();
    const sheet = page.getByRole("dialog", { name: /Filtros avanzados/ });
    expect(await sheet.evaluate((node) => node.scrollHeight - node.clientHeight)).toBeLessThanOrEqual(1);
  });

  test("toda tarjeta indica cuando se publico", async ({ page }) => {
    await page.goto("/#propiedades");
    const cards = page.locator("#propiedades article");
    await expect(cards).toHaveCount(6);
    for (let i = 0; i < 6; i += 1) {
      await expect(cards.nth(i)).toContainText(/Publicado: \d{1,2} [a-z]{3,4}\. \d{4}/);
      await expect(cards.nth(i).locator("time")).toHaveAttribute("datetime", /^\d{4}-\d{2}-\d{2}T/);
    }
  });

  test("paginacion entre las dos paginas", async ({ page }) => {
    await page.goto("/");
    await ready(page);
    await page.getByRole("navigation", { name: "Paginación del listado" }).getByRole("link", { name: "2", exact: true }).click();
    // Navegacion real con el servidor: con la suite en paralelo puede tardar mas que el plazo por defecto.
    await expect(page).toHaveURL(/pagina=2/, { timeout: 15_000 });
    await expect(page.locator("#propiedades article")).toHaveCount(6);
  });

  test("logo y fotos de la corredora cargan", async ({ page }) => {
    await page.goto("/");
    // Detras del retrato, el paisaje de Chiloe desenfocado.
    const backdrop = page.locator("#inicio [data-backdrop] img");
    await expect(backdrop).toHaveCSS("filter", "blur(3px)");
    await expect.poll(() => backdrop.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0), { timeout: 15_000 }).toBe(true);
    await ready(page);
    for (const image of [page.locator("header").getByRole("link", { name: "Pamela Marín Propiedades, inicio" }).locator("img"), page.locator("#inicio").getByRole("img", { name: /Pamela Marín/ })]) {
      await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
    }

    for (const section of ["#nosotros", "#contacto"]) {
      const avatar = page.locator(`${section} img`).first();
      await avatar.scrollIntoViewIfNeeded();
      await expect(avatar).toHaveAttribute("alt", /Pamela Marín/);
      await expect.poll(() => avatar.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
    }
  });

  test("contacto verificado, horario, perfil de ChilePropiedades y direccion", async ({ page }) => {
    await page.goto("/");
    await ready(page);
    // La portada no lleva tarjetas flotantes: el contacto verificado esta en la seccion Contacto y en el pie.
    await expect(page.locator("#inicio").getByText("cuenta verificada")).toHaveCount(0);
    const whatsapp = page.locator("#contacto").getByRole("link", { name: /Pamela Marín Propiedades.*cuenta verificada/ });
    await expect(whatsapp).toHaveAttribute("href", /wa\.me\/56959730585/);
    await expect(whatsapp).toContainText("+56 9 5973 0585");
    await expect(page.locator("footer").getByText("Atiende hasta las 18:00 pm")).toBeAttached();
    const footer = page.locator("footer");
    await expect(footer.getByRole("link", { name: /ChilePropiedades/ })).toHaveAttribute("href", "https://chilepropiedades.cl/ver-corredora/80271283/pamela-marin/0");
    await expect(footer.getByRole("link", { name: "Instagram" })).toHaveAttribute("href", "https://www.instagram.com/pamelamarinpropiedades");
    await expect(footer.getByRole("link", { name: "Facebook" })).toHaveAttribute("href", /facebook\.com/);
    await expect(footer.getByRole("link", { name: "TikTok" })).toHaveAttribute("href", /tiktok\.com/);
    await expect(page.locator("#contacto")).toContainText("Chiloé, Concepción y Antofagasta");
    await expect(page.locator("#nosotros")).toContainText("Cobertura en 3 zonas de Chile");
    await expect(page.locator("#servicios").getByRole("link", { name: "Quiero arrendar" })).toHaveAttribute("href", /wa\.me\/56959730585/);
    // Ni los servicios ni las tarjetas de "Lo que te entregamos" van numerados.
    for (const section of ["#servicios", "#nosotros"]) {
      await expect(page.locator(section).getByText(/^0\d$/)).toHaveCount(0);
    }
    await expect(footer.getByRole("link", { name: /Pasaje Zúñiga/ })).toHaveAttribute("href", /google\.com\/maps\/search\/Pasaje/);
    await expect(footer.getByRole("link", { name: /pamelamarin\.propiedades@gmail\.com/ })).toHaveAttribute("href", "mailto:pamelamarin.propiedades@gmail.com");
  });

  test("tasacion y staff: dos pestanas en una banda, con teclado y ancla", async ({ page }) => {
    await page.goto("/");
    await ready(page);
    const tabs = page.getByRole("tablist", { name: "Servicios técnicos" }).getByRole("tab");
    await expect(tabs).toHaveText([/Tasación y topografía/, /Staff/]);
    const valuation = page.locator("#tasacion");
    await valuation.scrollIntoViewIfNeeded();
    await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
    await expect(valuation.getByRole("heading", { level: 2 })).toHaveText("Tasación y topografía");
    await expect(valuation.getByText("Fernando Kohle")).toBeVisible();
    await expect(valuation.getByRole("link", { name: /Solicitar tasación/ })).toHaveAttribute("href", /wa\.me\/56959730585/);
    // La banda ocupa todo el ancho de la pantalla, no el contenedor.
    const band = await page.locator("section[aria-label^='Tasación'] > div").boundingBox();
    expect(Math.round(band?.width ?? 0)).toBe(await page.evaluate(() => document.documentElement.clientWidth));
    await tabs.first().focus();
    await page.keyboard.press("ArrowRight");
    await expect(tabs.last()).toHaveAttribute("aria-selected", "true");
    await expect(tabs.last()).toBeFocused();
    await expect(page.locator("#staff")).toBeVisible();
    await expect(valuation).toBeHidden();
    await page.keyboard.press("Home");
    await expect(valuation).toBeVisible();
    await expectNoAxeViolations(page);
    await page.goto("/#staff");
    await ready(page);
    await expect(page.locator("#staff")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
  });

  test("staff: regularizacion con arquitecta, alcance y consulta por WhatsApp", async ({ page }) => {
    await page.goto("/");
    await ready(page);
    const staff = page.locator("#staff");
    await expect(staff).toBeHidden();
    await page.getByRole("tab", { name: "Staff" }).scrollIntoViewIfNeeded();
    await page.getByRole("tab", { name: "Staff" }).click();
    await expect(staff).toBeVisible();
    await expect(staff.getByRole("heading", { level: 2 })).toHaveText("Regularización de propiedades");
    await expect(staff.getByText("En la isla de Chiloé")).toBeVisible();
    await expect(staff.getByText("Gestión técnica con arquitecta de reconocida trayectoria")).toBeVisible();
    await expect(staff.getByRole("list", { name: "Inmuebles y proyectos" }).getByRole("listitem")).toHaveCount(4);
    await expect(staff.getByRole("list", { name: "Subdivisiones y redes" }).getByRole("listitem")).toHaveCount(3);
    await expect(staff.getByRole("img", { name: /casa de tejuelas/ })).toBeVisible();
    await expect(staff.getByRole("link", { name: /Consultar por regularización/ })).toHaveAttribute("href", /wa\.me\/56959730585/);
    await expectNoAxeViolations(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
  });

  test.skip("drone: anunciado como proximo, centrado, con ilustracion y sin botones", async ({ page }) => {
    await page.goto("/");
    await ready(page);
    const drone = page.locator("#drone");
    await drone.scrollIntoViewIfNeeded();
    await expect(drone.getByText("Próximamente")).toBeVisible();
    await expect(drone.getByRole("heading", { level: 2 })).toHaveText("Servicio de drone");
    await expect(drone.getByRole("img", { name: /drone/ })).toBeVisible();
    await expect(drone.getByRole("list", { name: "Qué podrás ver" }).getByRole("listitem")).toHaveCount(3);
    await expect(drone.getByRole("link")).toHaveCount(0);
    // La animacion es corta y termina sola (WCAG 2.2.2): nunca en bucle.
    expect(await drone.evaluate((node) => node.getAnimations({ subtree: true }).every((a) => Number.isFinite(a.effect?.getComputedTiming().endTime)))).toBe(true);
    await expectNoAxeViolations(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
  });

  test("las secciones aparecen en cascada al entrar en pantalla", async ({ page }) => {
    await page.goto("/");
    await ready(page);
    const services = page.locator("#servicios ul[data-reveal]");
    await expect(services).not.toHaveAttribute("data-revealed");
    await expect(services.locator("> li").first()).toHaveCSS("opacity", "0");
    await services.scrollIntoViewIfNeeded();
    await expect(services).toHaveAttribute("data-revealed", "anim");
    await expect(services.locator("> li").last()).toHaveCSS("opacity", "1");
  });

  test("contacto flotante con WhatsApp y correo; boton para subir al bajar", async ({ page }) => {
    await page.goto("/");
    await ready(page);
    // En la portada el boton aparece al bajar (arriba ya esta el contacto de la corredora).
    await expect(page.getByRole("button", { name: "¿Conversamos?" })).toBeHidden();
    await page.mouse.wheel(0, 900);
    const toggle = page.getByRole("button", { name: "¿Conversamos?" });
    // Circular y pequeño, sin texto a la vista.
    await expect(toggle).toBeVisible();
    const size = await toggle.evaluate((node: HTMLElement) => ({ w: node.offsetWidth, h: node.offsetHeight }));
    expect(size.w).toBe(size.h);
    expect(size.w).toBeLessThanOrEqual(60);
    const panel = page.locator(`[id="${await toggle.getAttribute("aria-controls")}"]`);
    await expect(panel.getByRole("link", { name: /WhatsApp/ })).toBeHidden();

    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(panel.getByRole("link", { name: /WhatsApp/ })).toBeVisible();
    await expect(panel.getByRole("link", { name: /Correo/ })).toHaveAttribute("href", "mailto:pamelamarin.propiedades@gmail.com");
    // Nada se sale del panel (el correo largo se ajusta en su fila).
    expect(await panel.evaluate((el) => { const right = el.getBoundingClientRect().right; return [...el.querySelectorAll("*")].filter((node) => node.getBoundingClientRect().right > right + 0.5).length; })).toBe(0);
    await page.keyboard.press("Escape");
    await expect(panel.getByRole("link", { name: /WhatsApp/ })).toBeHidden();
    await expect(toggle).toBeFocused();

    const up = page.getByRole("button", { name: "Subir al inicio" });
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await expect(up).toBeHidden();
    await page.locator("footer").scrollIntoViewIfNeeded();
    await expect(up).toBeVisible();
    await up.click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  });

  test("con movimiento reducido no se oculta nada", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await ready(page);
    await expect(page.locator("#servicios ul[data-reveal] > li").first()).toHaveCSS("opacity", "1");
  });

  test("a11y (axe) en la home", async ({ page }) => {
    await page.goto("/");
    await ready(page);
    await expectNoAxeViolations(page);
  });

  test("a11y (axe) con filtros aplicados; el sitio sigue blanco aunque el sistema prefiera oscuro", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/?tipo=casa&orden=precio-asc#propiedades");
    await ready(page);
    await expect(page.locator("body")).toHaveCSS("background-color", /^(rgb\(255, 255, 255\)|lab\(100 0 0\))$/);
    await expectNoAxeViolations(page);
  });

  test("teclado: el enlace Saltar al contenido enfoca el contenido principal", async ({ page, isMobile }) => {
    test.skip(isMobile, "El recorrido por teclado se prueba en escritorio");
    await page.goto("/");
    await ready(page);
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Saltar al contenido" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("main")).toBeFocused();
  });

  test("slider: sin pausa ni autoplay; contador y flechas cambian de diapositiva", async ({ page }) => {
    await page.goto("/");
    await ready(page);
    const slider = page.getByRole("region", { name: "Propiedades destacadas" });
    await expect(slider.getByRole("button", { name: /Pausar|Reanudar/ })).toHaveCount(0);
    const counter = slider.locator("p[aria-live]");
    await expect(counter).toContainText("1");
    await slider.getByRole("button", { name: "Siguiente" }).click();
    await expect(counter).toContainText("2");
    await slider.getByRole("button", { name: "Anterior" }).click();
    await expect(counter).toContainText("1");
    // Sin autoplay: pasado un rato sigue en la misma diapositiva.
    await page.waitForTimeout(1500);
    await expect(counter).toContainText("1");
  });

  test("formulario de contacto: valida, muestra errores accesibles y abre WhatsApp", async ({ page, context }) => {
    await page.goto("/#contacto");
    await ready(page);
    // El formulario carga cuando la seccion se acerca a la pantalla: se lleva a la vista explicitamente.
    await page.locator("#contacto").scrollIntoViewIfNeeded();
    await page.getByRole("button", { name: "Enviar por WhatsApp" }).click();
    await expectNoAxeViolations(page);
    const name = page.getByLabel("Tu nombre");
    await expect(name).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByText(/Escribe tu nombre/)).toBeVisible();
    const phone = page.getByLabel("Tu teléfono");
    await expect(phone).toHaveAttribute("aria-invalid", "true");

    await name.fill("Carla Soto");
    await phone.fill("9 1234 5678");
    await expect(name).not.toHaveAttribute("aria-invalid", "true");
    await expect(phone).not.toHaveAttribute("aria-invalid", "true");

    // Las ideas cambian con el tema y completan el mensaje.
    await page.getByText("Vender", { exact: true }).click();
    const idea = page.getByRole("button", { name: "Quiero vender mi casa y saber en cuánto publicarla." });
    await idea.click();
    await expect(page.getByLabel("Mensaje", { exact: true })).toHaveValue("Quiero vender mi casa y saber en cuánto publicarla.");
    await expect(idea).toHaveAttribute("aria-pressed", "true");

    // Sin red real: se intercepta el destino y se verifica que el enlace sea el esperado.
    await context.route(/(wa\.me|whatsapp\.com)/, (route) => route.fulfill({ status: 200, contentType: "text/html", body: "ok" }));
    const popup = context.waitForEvent("page");
    await page.getByRole("button", { name: "Enviar por WhatsApp" }).click();
    const opened = await popup;
    expect(opened.url()).toMatch(/wa\.me\/56959730585|phone=56959730585/);
    expect(decodeURIComponent(opened.url())).toContain("+56 9 1234 5678");
    await expect(page.getByText(/Abrimos WhatsApp/)).toBeVisible();
  });
});
