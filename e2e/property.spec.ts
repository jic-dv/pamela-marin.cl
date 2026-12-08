import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const SLUG = "casa-de-dos-pisos-en-barrio-familiar-de-puerto-montt-1210";

test.describe("detalle de propiedad", () => {
  test("SEO, JSON-LD y contenido en el HTML inicial", async ({ page, request }) => {
    await page.goto(`/propiedades/${SLUG}`);
    await expect(page.locator("h1")).toHaveCount(1);
    const title = await page.title();
    expect(title.length).toBeLessThanOrEqual(60);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`/propiedades/${SLUG}$`));

    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const listing = blocks.flatMap((b) => [JSON.parse(b)].flat()).find((b) => b["@type"] === "RealEstateListing");
    expect(listing.offers.price).toBe(159_000_000);
    expect(listing.contentLocation.geo.latitude).toBeCloseTo(-41.469, 2);

    const html = await (await request.get(`/propiedades/${SLUG}`)).text();
    expect(html).toContain("$159.000.000");
  });

  test("atributos propios de la ficha y su codigo", async ({ page }) => {
    await page.goto(`/propiedades/${SLUG}`);
    const features = page.getByRole("region", { name: "Características" });
    await expect(features.locator("dt")).toHaveText(["Orientación"]);
    await expect(features.locator("dd")).toHaveText(["Norte"]);
    await expect(page.getByRole("complementary", { name: "Precio y contacto" })).toContainText("EJ-1210");
  });

  test("compartir copia la direccion de la ficha y lo avisa", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto(`/propiedades/${SLUG}?utm=x#descripcion`);
    await page.waitForLoadState("networkidle");
    await page.getByRole("button", { name: "Compartir", exact: true }).click();
    await page.getByRole("dialog", { name: "Compartir esta propiedad" }).getByRole("button", { name: /Copiar enlace/ }).click();
    await expect(page.getByRole("status").filter({ hasText: "Enlace copiado al portapapeles" })).toBeAttached();
    const toast = page.locator("[data-toast]");
    await expect(toast).toBeVisible();
    // Se copia la direccion limpia, sin parametros ni anclas.
    expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(new RegExp(`^http://localhost:3100/propiedades/${SLUG}$`));
    await page.waitForTimeout(400);
    const results = await new AxeBuilder({ page }).include("article header").analyze();
    expect(results.violations.map((v) => v.id)).toEqual([]);
    await expect(toast).toHaveCount(0, { timeout: 6000 });
  });

  test("compartir sin portapapeles explica como copiar a mano", async ({ page }) => {
    await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", { value: undefined }));
    await page.goto(`/propiedades/${SLUG}`);
    await page.waitForLoadState("networkidle");
    await page.getByRole("button", { name: "Compartir", exact: true }).click();
    await page.getByRole("button", { name: /Copiar enlace/ }).click();
    await expect(page.locator("[data-toast]")).toContainText("Cópialo desde la barra de direcciones");
  });

  test("compartir en redes: enlaces de WhatsApp y Facebook e imagenes para historia y publicacion", async ({ page, request }) => {
    await page.goto(`/propiedades/${SLUG}`);
    await page.waitForLoadState("networkidle");
    const button = page.getByRole("button", { name: "Compartir", exact: true });
    await button.click();
    const panel = page.getByRole("dialog", { name: "Compartir esta propiedad" });
    await expect(panel).toBeVisible();
    await expect(button).toHaveAttribute("aria-expanded", "true");
    // Modal en la capa superior del navegador: por encima del encabezado fijo y de la tarjeta lateral.
    expect(await panel.evaluate((dialog) => dialog.matches(":modal"))).toBe(true);
    const whatsapp = panel.getByRole("link", { name: /WhatsApp/ });
    await expect(whatsapp).toBeFocused();
    await expect(whatsapp).toHaveAttribute("href", new RegExp(String.raw`^https://wa\.me/\?text=.*${SLUG}`));
    await expect(panel.getByRole("link", { name: /Facebook/ })).toHaveAttribute("href", new RegExp(String.raw`facebook\.com/sharer/sharer\.php\?u=.*${SLUG}`));
    // Las dos vistas previas cargan la imagen generada en el servidor.
    const previews = panel.getByRole("img");
    await expect(previews).toHaveCount(2);
    await expect.poll(() => previews.evaluateAll((imgs) => imgs.every((img) => (img as HTMLImageElement).complete && (img as HTMLImageElement).naturalWidth > 0))).toBe(true);
    const results = await new AxeBuilder({ page }).include("article header").exclude("[data-decorative]").analyze();
    expect(results.violations.map((v) => v.id)).toEqual([]);
    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    await expect(button).toBeFocused();

    for (const [format, width, height] of [["historia", 1080, 1920], ["publicacion", 1080, 1350]] as const) {
      const response = await request.get(`/propiedades/${SLUG}/compartir/${format}.jpg`);
      expect(response.status()).toBe(200);
      expect(response.headers()["content-type"]).toBe("image/jpeg");
      const body = await response.body();
      // Alto y ancho del marcador SOF de JPEG.
      const sof = body.findIndex((byte, i) => byte === 0xff && (body[i + 1] === 0xc0 || body[i + 1] === 0xc2));
      expect([body.readUInt16BE(sof + 7), body.readUInt16BE(sof + 5)]).toEqual([width, height]);
    }
    expect((await request.get(`/propiedades/${SLUG}/compartir/otra.jpg`)).status()).toBe(404);
  });

  test("carrusel de relacionadas: excluye la actual y avanza con las flechas", async ({ page }) => {
    await page.goto(`/propiedades/${SLUG}`);
    await page.waitForLoadState("networkidle");
    const carousel = page.getByRole("group", { name: "Propiedades relacionadas" });
    await carousel.scrollIntoViewIfNeeded();
    await expect(carousel.getByRole("article")).toHaveCount(8);
    await expect(carousel.locator(`a[href="/propiedades/${SLUG}"]`)).toHaveCount(0);

    const previous = carousel.getByRole("button", { name: "Anteriores" });
    const next = carousel.getByRole("button", { name: "Siguientes" });
    await expect(previous).toBeDisabled();
    await expect(carousel.locator("p[aria-live]")).toContainText(/^1/);
    await next.click();
    await expect(previous).toBeEnabled();
    await expect(carousel.locator("p[aria-live]")).not.toContainText(/^1 /);
  });

  test("ruta inexistente responde 404 y slug malicioso no rompe", async ({ request }) => {
    expect((await request.get("/propiedades/no-existe-123")).status()).toBe(404);
    expect((await request.get("/propiedades/%3Cscript%3E")).status()).toBe(404);
  });

  test("el mapa se muestra solo al llegar a su seccion y trae sus botones", async ({ page }) => {
    const thirdParty: string[] = [];
    page.on("request", (request) => {
      const url = new URL(request.url());
      if (url.hostname.endsWith("openstreetmap.org") || url.hostname.endsWith("opentopomap.org")) thirdParty.push(url.hostname);
    });
    await page.goto(`/propiedades/${SLUG}`);
    await page.waitForLoadState("networkidle");
    // Lejos del mapa no se pide nada a terceros.
    expect(thirdParty).toEqual([]);

    await page.getByRole("heading", { name: "Ubicación en el mapa" }).scrollIntoViewIfNeeded();
    await page.mouse.wheel(0, 500);
    await expect(page.getByRole("region", { name: /Mapa con la ubicación/ })).toBeVisible();
    await expect.poll(() => thirdParty.length).toBeGreaterThan(0);
    await expect(page.getByRole("link", { name: /Abrir en Google Maps/ })).toHaveAttribute("href", /google\.com\/maps\/search/);
    await expect(page.getByRole("link", { name: /Cómo llegar/ })).toHaveCount(0);
  });

  test("galeria: miniaturas, controles y visor ampliado", async ({ page }) => {
    await page.goto(`/propiedades/${SLUG}`);
    await page.waitForLoadState("networkidle");
    const gallery = page.getByRole("group", { name: "Fotos de la propiedad" });
    const thumbs = gallery.getByRole("list", { name: "Miniaturas" }).getByRole("button");
    await expect(thumbs).toHaveCount(8);
    const counter = gallery.locator("p[aria-live]");
    await expect(counter).toContainText("1 / 8");

    await thumbs.nth(4).click();
    await expect(counter).toContainText("5 / 8");
    await expect(thumbs.nth(4)).toHaveAttribute("aria-current", "true");
    await gallery.getByRole("button", { name: "Foto siguiente" }).click();
    await expect(counter).toContainText("6 / 8");
    // La galeria nunca ensancha la pagina.
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    await gallery.getByRole("button", { name: "Ampliar foto 6 de 8" }).click();
    const viewer = page.getByRole("dialog", { name: /Fotos de/ });
    await expect(viewer).toBeVisible();
    await expect(viewer.locator("p[aria-live]")).toContainText("6 / 8");
    await page.keyboard.press("ArrowRight");
    await expect(viewer.locator("p[aria-live]")).toContainText("7 / 8");
    const zoom = viewer.getByRole("button", { name: "Acercar la foto" });
    await zoom.click();
    await expect(zoom).toHaveAttribute("aria-pressed", "true");
    const results = await new AxeBuilder({ page }).include("dialog").analyze();
    expect(results.violations.map((v) => v.id)).toEqual([]);

    await page.keyboard.press("Escape");
    await expect(viewer).toBeHidden();
    await expect(counter).toContainText("7 / 8");
  });

  test("tarjeta de contacto con la corredora y sus tres canales", async ({ page }) => {
    await page.goto(`/propiedades/${SLUG}`);
    const card = page.getByRole("complementary", { name: "Precio y contacto" });
    await expect(card.getByRole("img", { name: /Pamela Marín/ })).toBeVisible();
    await expect(card.getByRole("link", { name: /WhatsApp/ })).toHaveAttribute("href", /wa\.me\/56959730585/);
    const call = card.getByRole("link", { name: "Llamar" });
    const mail = card.getByRole("link", { name: /Enviar correo/ });
    await expect(call).toHaveAttribute("href", "tel:+56959730585");
    await expect(mail).toHaveAttribute("href", /^mailto:pamelamarin\.propiedades@gmail\.com\?subject=/);
    // Llamar y correo comparten fila bajo WhatsApp, y su texto cabe.
    const [left, right] = [await call.boundingBox(), await mail.boundingBox()];
    expect(Math.abs((left?.y ?? 0) - (right?.y ?? 99))).toBeLessThan(2);
    for (const button of [call, mail]) {
      // Se mide el texto y no scrollWidth, que cuenta el brillo desplazado del boton.
      const fits = await button.evaluate((node) => {
        const range = document.createRange();
        range.selectNodeContents(node);
        const content = range.getBoundingClientRect();
        const box = node.getBoundingClientRect();
        return content.left >= box.left && content.right <= box.right;
      });
      expect(fits).toBe(true);
    }
    // La fecha de publicacion aparece una sola vez en la ficha.
    await expect(card).not.toContainText("Publicad");
    // Sin horario en la cabecera de la tarjeta.
    await expect(card).not.toContainText("Atiende hasta");
  });

  test("a11y (axe) en la ficha, con el mapa cargado", async ({ page }) => {
    await page.goto(`/propiedades/${SLUG}`);
    await page.getByRole("heading", { name: "Ubicación en el mapa" }).scrollIntoViewIfNeeded();
    await page.mouse.wheel(0, 500);
    await expect(page.getByRole("region", { name: /Mapa con la ubicación/ })).toBeVisible();
    // El boton flotante entra con una transicion tras el scroll: se da tiempo a que arranque antes de esperarla.
    await page.waitForTimeout(400);
    await page.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((node) => node.setAttribute("data-revealed", "instant")));
    await page.evaluate(() => Promise.allSettled(document.getAnimations().filter((a) => a.effect?.getComputedTiming().iterations !== Infinity).map((a) => a.finished)));
    const results = await new AxeBuilder({ page }).exclude("[data-decorative]").exclude(".leaflet-container").analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
  });
});

test.describe("etiquetas de enlaces, imagenes y redes", () => {
  // En el catalogo de ejemplo la unica pagina de busqueda con fichas suficientes es la del sur.
  const paths = ["/", `/propiedades/${SLUG}`, "/propiedades-en-el-sur-de-chile", "/privacidad", "/terminos", "/cookies"];

  test("todo enlace lleva title y toda imagen lleva alt y title", async ({ page }) => {
    for (const path of paths) {
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      // El mapa y el formulario cargan al acercarse: se recorre la pagina antes de revisar.
      for (let y = 0; y < (await page.evaluate(() => document.body.scrollHeight)); y += 600) {
        await page.mouse.wheel(0, 600);
        await page.waitForTimeout(60);
      }
      await page.waitForLoadState("networkidle");
      const missing = await page.evaluate(() => [
        ...[...document.querySelectorAll("a[href]")].filter((a) => !a.getAttribute("title")?.trim()).map((a) => `a ${a.getAttribute("href")}`),
        // Las teselas del mapa las crea Leaflet y son trozos decorativos de un mismo plano.
        ...[...document.querySelectorAll("img:not(.leaflet-tile)")]
          .filter((img) => !img.getAttribute("alt")?.trim() || !img.getAttribute("title")?.trim())
          .map((img) => `img ${img.getAttribute("src")}`),
      ]);
      expect(missing, path).toEqual([]);
    }
  });

  test("cada pagina tiene su imagen social, igual en Open Graph y Twitter", async ({ page, request }) => {
    const images: string[] = [];
    for (const path of paths) {
      await page.goto(path);
      const meta = (selector: string) => page.locator(selector).getAttribute("content");
      const og = (await meta('meta[property="og:image"]')) ?? "";
      expect(await meta('meta[name="twitter:image"]'), path).toBe(og);
      expect(await meta('meta[property="og:image:alt"]'), path).toBeTruthy();
      const response = await request.get(og);
      expect(response.status(), path).toBe(200);
      expect(response.headers()["content-type"], path).toBe(await meta('meta[property="og:image:type"]'));
      // WhatsApp no muestra la vista previa de imagenes pesadas.
      expect((await response.body()).length, path).toBeLessThan(600_000);
      images.push(new URL(og).pathname);
    }
    expect(new Set(images).size).toBe(paths.length);
  });
});

test.describe("propiedad reservada", () => {
  test("lleva la insignia en la ficha y el mensaje de WhatsApp lo menciona", async ({ page }) => {
    await page.goto("/propiedades/campo-de-12-hectareas-con-huerto-de-manzanos-en-osorno-1206");
    const contact = page.getByRole("complementary", { name: "Precio y contacto" });
    await expect(contact.getByText("Reservada", { exact: true })).toBeVisible();
    const href = await contact.getByRole("link", { name: /Consultar por WhatsApp/ }).getAttribute("href");
    expect(decodeURIComponent(href ?? "")).toContain("está reservada");
    expect(await page.locator('script[type="application/ld+json"]').first().textContent()).toContain("schema.org/Reserved");
    const results = await new AxeBuilder({ page }).exclude("[data-decorative]").analyze();
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });
});

test.describe("paginas de busqueda", () => {
  const PATH = "/propiedades-en-el-sur-de-chile";

  test("titulo, canonical, datos estructurados, fichas y enlace desde el pie", async ({ page }) => {
    await page.goto("/");
    await page.locator("footer").getByRole("link", { name: "Propiedades en el sur" }).click();
    await expect(page).toHaveURL(new RegExp(`${PATH}$`), { timeout: 15_000 });
    // Las etiquetas se miden con carga directa, como las lee un buscador.
    await page.goto(PATH);
    await expect(page.locator("h1")).toHaveCount(1);
    const title = await page.title();
    expect(title.length).toBeGreaterThanOrEqual(50);
    expect(title.length).toBeLessThanOrEqual(60);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${PATH}$`));
    const json = JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent()) ?? "{}");
    const list = json["@graph"][0].mainEntity;
    expect(list.numberOfItems).toBe(await page.locator("main article").count());
    expect(list.numberOfItems).toBeGreaterThan(1);
    const results = await new AxeBuilder({ page }).exclude("[data-decorative]").analyze();
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });

  test("una pagina sin fichas o inventada responde 404", async ({ request }) => {
    expect((await request.get("/casas-en-chiloe")).status()).toBe(404);
    expect((await request.get("/lo-que-sea")).status()).toBe(404);
  });
});

test.describe("rutas de soporte", () => {
  test("legales, sitemap, robots y llms.txt", async ({ request }) => {
    for (const path of ["/privacidad", "/terminos", "/cookies"]) expect((await request.get(path)).status()).toBe(200);

    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).toContain(`/propiedades/${SLUG}`);
    expect(sitemap.match(/<loc>/g)?.length).toBe(17);
    expect(sitemap).toContain("/propiedades-en-el-sur-de-chile");

    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toContain("Disallow: /");
    // Sin indexar, igual se deja leer la vista previa de los enlaces compartidos (foto, titulo y precio).
    expect(robots).toMatch(/User-Agent: facebookexternalhit[\s\S]*?Allow: \//);

    for (const icon of ["/icon.png", "/apple-icon.png", "/icon-192.png", "/icon-512.png"]) {
      const response = await request.get(icon);
      expect(response.status()).toBe(200);
      expect(response.headers()["content-type"]).toContain("image/png");
    }
    expect(await (await request.get("/manifest.webmanifest")).text()).toContain("/icon-512.png");

    const llms = await (await request.get("/llms.txt")).text();
    expect(llms).toContain("# Pamela Marín Propiedades");
  });

  test("a11y (axe) en las paginas legales", async ({ page }) => {
    for (const path of ["/privacidad", "/terminos", "/cookies"]) {
      await page.goto(path);
      await expect(page.locator("h1")).toHaveCount(1);
      // data-decorative: la palabra de marca gigante del footer y otras capas sin contenido.
      const results = await new AxeBuilder({ page }).exclude("[data-decorative]").analyze();
      expect(results.violations.map((v) => v.id)).toEqual([]);
    }
  });
});
