# Pamela Marín Propiedades

Reglas completas del agente: @docs/prompt-maestro-frontend.md (plantilla v1.0, §1 a §21 y reglas de rendimiento/SEO/seguridad al final).

## BLOQUE 0 - Configuración del proyecto

```
PROYECTO:              Pamela Marín Propiedades (marca, contacto y propiedades reales)
DOMINIO:               por definir
TIPO:                  portal de propiedades de una corredora (landing + listado con filtros + ficha)
PROBLEMA DE NEGOCIO:   mostrar propiedades con filtros claros y ubicación exacta en mapa, y llevar al contacto por WhatsApp
AUDIENCIA:             personas que compran, venden o arriendan propiedades; la corredora opera desde Quinchao, Chiloé
ESTADO:                sitio de la corredora, en preparacion para produccion

SEO crítico:           sí
Interactividad alta:   no (filtros por URL, slider, mapa bajo demanda, un formulario)
Volumen de datos:      bajo (catalogo real en carga; las 12 de ejemplo quedan para pruebas)
Tiempo real:           no
Autenticación:         no
Multi-idioma:          no (es-CL)
Equipo:                1
Deadline duro:         no

Locale principal:      es-CL
Moneda y formato:      CLP sin decimales (UF con 2 decimales si aparece)
Taxonomía territorial: región > comuna
Identificadores:       ninguno
Marco legal de datos:  Ley 19.628 (CL) hoy; Ley 21.719 desde el 15-10-2027 (aplazada por la Ley 21.855)

Atributos de marca:    cercana, clara, luminosa, confiable
Referencias visuales:  Luxora (estructura); portada propia con el retrato de la corredora
Restricciones de marca:paleta dorado, negro y verde olivo #666F3D (token `--color-olive`, unica fuente de los verdes) sobre blanco y marfil; Manrope; logo dorado solo sobre fondo oscuro

JS cliente por ruta:   landing < 120 KB, detalle < 150 KB (ver "Estado conocido")
LCP / INP / CLS:       2.5s / 200ms / 0.1

dev:        npm run dev
build:      npm run build
test:       npm test
lint:       npm run lint
typecheck:  npm run typecheck
e2e:        CATALOG=mock npm run build && PW_CHANNEL=msedge npm run e2e   (Playwright arranca su propio servidor en :3100)
```

## Decisiones de este repo (prevalecen sobre la plantilla)

- Portada (`Hero`): fondo negro -> verde bosque con borde inferior redondeado y filete dorado (`hx-hero`), buscador marfil montado sobre ese borde desde tablet, retrato sin fondo sobre una foto de Chiloe en arco, desenfocada (decision del cliente) y con filete dorado, que se apaga hacia abajo (`HERO.backdrop`, `hx-backdrop`, `hx-portrait`; Unsplash, conviene reemplazarla por una foto propia), sin tarjetas ni botones flotantes sobre el retrato (el cliente los quito; el unico acceso a WhatsApp de la portada es el boton dorado del texto); en movil el retrato va primero. Debajo: Destacadas (slider), listado, Nosotros, Mision y vision, Servicios, Drone (anuncio "Proximamente", pedido del 2026-11-30), Staff, Contacto y footer. Seccion nueva = etiqueta `SectionLabel` + titulo.
- Paleta en `globals.css`: `olive` #666F3D (de el salen `accent`, `link` y `focus`), `ink` (negro oliva), `forest` (olivo oscuro), `accent` (texto blanco), `gold` (texto negro encima o texto sobre oscuro), `gold-ink` (texto sobre claro), `deep` (crema). Header y footer son oscuros.
- Glassmorphism con `hx-glass` y `hx-glass-strong` (globals.css), siempre con fallback blanco solido. Sobre vidrio el texto va en tinta oscura.
- Header de altura 5.5rem, siempre oscuro (`hx-header`); el hero sube bajo el (`-mt-[5.5rem] pt-[5.5rem]`) y se funde. Dentro del header el foco es dorado.
- Menu movil: panel de vidrio + velo (`MobileMenu`), items con icono y entrada escalonada, tarjeta de la corredora como `children` desde el servidor. Bloquea el scroll mientras esta abierto.
- Operacion en el panel (Todas, Venta, Arriendo, Arriendo temporal; `op` en la URL): los conteos por tipo se calculan dentro de la operacion elegida y al cambiarla se limpia el precio (otra escala) y el tipo si no existe en ella.
- Listado (decision del cliente): arriba `ListingToolbar` con lo basico (titulo "Busca tu Propiedad", total, buscador libre `q` con `utils/search-text.ts`, vista `grilla`/`lista`/`mapa`, operacion, tipo, zona y precio); debajo, columna `FilterSidebar` con lo avanzado (`dorm`, `banos`, `estac`, `m2c`, `m2t`, `car`) y a su lado los resultados con chips y orden (`ResultsHeader`).
- Filtros en pantallas angostas: barra compacta (titulo y total en una linea, pildoras en filas deslizables con `ScrollRow`, zona y precio a dos columnas) y barra fija con filtros avanzados, orden (`SortMenu`) y vista (`ViewSwitch`); filtrar no mueve la pagina. La seccion del listado usa `Section compact`. La navegacion en pildora del header aparece desde `lg` (en tablet no cabia).
- Filtros avanzados: cada opcion muestra cuantas propiedades deja y sin resultados no es enlace; usan `FilterLink keepScroll`. Bajo `lg` se abren en un panel inferior (`AdvancedFilters`, `<dialog>` `hx-sheet`) con boton fijo y "Ver N propiedades"; se dibujan en un solo lugar a la vez. Las caracteristicas filtrables salen de `utils/amenities.ts`. Las secciones se pliegan con `shared/components/ui/Collapsible` (excepcion pedida por el cliente a animar solo transform/opacity: se anima la fila de la grilla).
- Tarjetas: fotos recorribles (`CardPhotos`: flechas al pasar el puntero, siempre en tactil, vecinas bajo demanda; `swipe={false}` dentro de un carrusel) y fecha de publicacion (`PublishedDate`, desde `createdAt`) en toda tarjeta, en el mapa y en la ficha. Cada diapositiva lleva `overflow-hidden` para que la foto ampliada no asome en la vecina. La foto va pegada a los bordes superior y laterales (decision del cliente), tambien en la tarjeta del mapa: `article` sin relleno ni borde, el borde lo dibuja el bloque de datos.
- Mapa: pin con foto y precio; los cercanos se agrupan (`utils/map-groups.ts`) y al tocarlos el mapa se acerca; la tarjeta (`MapCard`, portal en el popup) se abre al tocar el pin. Los datos salen de `toMapMarker`. Los estilos del mapa van fuera de capas porque `leaflet.css` ganaria a las utilidades.
- Next 16 repite el ancla al volver a la URL de carga: `ListingProvider` la normaliza.
- Portada sin etiqueta sobre el h1 (decision del cliente).
- Servicios y "Lo que te entregamos" sin numeracion (decision del cliente).
- Tarjeta de contacto de la ficha (decision del cliente): precio sin fondo de color; WhatsApp a lo ancho y debajo "Llamar" y "Enviar correo" lado a lado. La fecha de publicacion va solo bajo el titulo y su cabecera no muestra el horario.
- Staff (`StaffSection`): recrea en HTML el afiche `public/images/staff/staff.webp` (regularizacion en Chiloe con arquitecta); la foto sale de `node scripts/make-staff-assets.mjs`. La pildora roja del afiche se omitio: las palabras clave van en dorado, segun la paleta. Sin enlace en la navegacion.
- Textos: salen del sitio actual de la corredora y viven en `features/site/content.ts`; zonas (`SITE.coverage`: 3 desde el 2026-11-30, sin Santiago; el titulo "Cobertura en 3 zonas" de `ABOUT_POINTS` debe coincidir), redes (`SITE.social`) y alianza con Rock Properties.
- Precio: filtro en CLP o UF con minimo y maximo (`moneda`, `min`, `max` en la URL; reglas en `utils/price-range.ts`, sin Zod). Controles: `PriceField` (buscador) y `PriceDeckFilter` (panel del listado).
- Barra superior (decision del cliente): sin foto de la corredora (se repetia demasiado); el logo no se anima y el boton Contacto solo lleva al formulario. Desde el 2026-11-28 ambos tienen `title` (reemplaza la decision anterior de no mostrar globos).
- Todo enlace lleva `title` y toda imagen `alt` y `title` no vacios, tambien las decorativas (`Media` exige `title`; pedido del 2026-11-28, prevalece sobre `alt=""`). Lo decorativo se oculta a lectores de pantalla con `aria-hidden` en el contenedor. Excepcion: las teselas de Leaflet. Lo verifica `e2e/property.spec.ts`.
- Imagenes sociales: cada ruta indexable tiene su `opengraph-image.tsx` (Twitter la hereda) con los mismos textos de la pagina; un `openGraph` en un segmento hijo no hereda la imagen del padre. Base en `shared/lib/og.tsx`. La portada replica el hero (retrato PNG de `node scripts/make-og-assets.mjs`, regenerarlo si cambia el retrato); la ficha muestra la foto principal y sale en JPEG (`toJpeg`, `sharp`) para quedar bajo 600 KB.
- Filtros: `SelectField` (combobox/listbox ARIA propio, se reubica arriba/derecha si no cabe, sin borde de foco al hacer clic). Es JS-only: sin JS el formulario no cambia valores.
- Buscando: `ListingProvider` + `FilterLink` + `ResultsFrame`. Todo control de filtro, orden, vista o paginado debe ser `FilterLink` y vivir dentro del proveedor. El spinner reemplaza al icono (`iconSpinner` + `FilterIcon`) o al texto, nunca se suma al lado; se identifica el control por id, no por href.
- Slider del hero sin autoplay ni pausa (sin pausa no se puede cumplir WCAG 2.2.2). No agregar autoplay.
- Precios: la propiedad se muestra en su moneda y su equivalente en la otra (`buildPriceView`). UF desde `open.er-api.com` (CLF) con respaldo `mindicador.cl`, cache 1 h, solo servidor (`shared/lib/uf.ts`). La atribucion de la fuente va en los Terminos (el cliente la quito de la ficha; las condiciones de la API gratuita la piden donde se usan las cotizaciones).
- Formulario de contacto con react-hook-form; reglas en `contact-validation.ts`. Se carga perezoso (`LazyContactForm`).
- Botones: `olive` (verde olivo) para ir a la ficha desde tarjetas y slider (nunca dorado ahi), `primary` negro que pasa a verde, `gold` para la accion principal sobre oscuro, `accent` verde, `whatsapp`. En `hx-gold-text` usar `background-image` (el atajo `background` anula `background-clip`).
- `SITE` en `shared/constants/site.ts` es la unica fuente de nombre, contactos, horario, direccion y perfil de ChilePropiedades. El contacto de WhatsApp se muestra con insignia de verificada (`VerifiedName`). El horario solo informa la hora de cierre: no inventar dias ni hora de apertura.
- Las fotos de las fichas son propias (decision del 2026-11-28): `public/images/propiedades/<codigo>/NN.webp`, generadas con `node scripts/import-property-photos.mjs <codigo> <carpeta-originales>` (1600 px, WebP, sin metadatos, sin repetidas) y declaradas con `propertyPhotos(codigo, cantidad)`. Los originales no van al repo. `images.unsplash.com` queda para el paisaje de la portada y el catalogo de ejemplo.
- Logo: `public/images/logo/logo.png`. `node scripts/make-logo-assets.mjs` genera `logo-completo.webp` (footer), `logo-marca.webp/.png` (header y OG), favicon e iconos sobre negro. `BrandLogo` usa monograma + nombre en texto en el header.
- Retrato: `public/images/pamela-marin/pamela-marin.webp` (sin fondo, portada). `node scripts/make-avatar.mjs` genera `pamela-marin-avatar.webp` (encuadre en el rostro). `/images/*` queda fuera del proxy y lleva una CSP propia sin scripts (next.config.ts).
- Todo botón y enlace con forma de botón es `rounded-full`. Los contenedores (tarjetas, paneles) conservan radios grandes.
- No mostrar coordenadas como texto en ninguna parte visible (sí en JSON-LD y en la URL de Google Maps).
- La navegación marca la sección activa con scroll spy (`NavLinks`): pildora dorada.
- En componentes cliente usar `cx` (clsx), nunca `cn` (arrastra tailwind-merge, ~10 KB gz).
- Animación solo con CSS (la sección final de la plantilla prohíbe motion/GSAP). Aparición en cascada: contenedor con `data-reveal` y `RevealObserver` en el layout (oculta solo con JS y sin movimiento reducido; lo visible al cargar no se anima). Micro animaciones al pasar el puntero: `hx-wiggle`, `hx-nudge`, `hx-nudge-x`, `hx-hop` dentro de un `group`. Se anima solo transform/opacity.
- Ficha: `layout.tsx` valida el slug antes de `loading.tsx` para conservar el 404 real. Orden: breadcrumb, encabezado, galeria (`PropertyGallery` -> `Gallery`: foto que llena el marco, miniaturas con flechas, visor `Lightbox` sobre `<dialog>` que muestra la foto completa con zoom), `ContactCard` (fija en escritorio), datos, descripcion, caracteristicas, mapa y carrusel de relacionadas (`rankRelated`, `CardCarousel`).
- Selectores del hero: el panel redondeado recorta y la lista desplazable va dentro (`hx-options`); la opcion activa se mantiene visible desplazando solo la lista, nunca la pagina.
- SEO (2026-11-29): paginas de busqueda en `features/seo/collections.ts` (ruta `app/[coleccion]`), cada una con texto propio y solo con 2 o mas fichas (`MIN_LISTINGS`); no crear paginas por variantes de una misma palabra clave ni de arriendo mientras no haya arriendos publicados. Marca y palabras clave en `features/seo/keywords.ts` (Google ignora `keywords`). Chiloe sale de `utils/geo.ts`. Un aviso repetido lleva `duplicateOf`: canonica a la ficha principal y fuera de sitemap y busquedas (hoy ninguno: el cliente elimino 116880396, que repetia 560122, el 2026-11-30). 150064136 tiene ubicacion aproximada (centro de Puerto Octay). 151134624 (tipo "Agricola" pedido por el cliente, entra en "campos" y en "hasta $50 millones") tiene ubicacion aproximada (Villa Quinchao) y su titulo de origen dice 5 ha frente a 2,5 ha en el detalle.
- Carga de propiedades (pedido permanente del cliente): al recibir un enlace del KiteProp de la corredora, leer la ficha completa (descripcion, detalles, mapa y todas las fotos), descargar las fotos a una carpeta temporal, importarlas con `scripts/import-property-photos.mjs`, revisarlas, crear `src/data/properties/<codigo>.ts`, agregarla a `index.ts` y avisar cualquier dato contradictorio del origen. Los datos sin campo propio van en `attributes`; no afirmar mas que la ficha.
- Drone (`DroneSection`, `DroneArt`; decision del cliente): centrado sobre blanco, sin fondo dorado y sin boton. SVG propio; su animacion (`hx-rotor`, `hx-flight`, `hx-beam`) dura menos de 5 s y termina sola (WCAG 2.2.2); no ponerla en bucle. El servicio aun no existe: no prometer fechas, precios ni equipos.
- Estado de la ficha (2026-11-30): `propertyStatus.name` "Activa" o "Reservada" se publican; "Reservada" muestra `ReservedBadge` (rojo, `--color-danger`) en tarjetas, destacadas, mapa, galeria y tarjeta de contacto, cambia el mensaje de WhatsApp y el JSON-LD. Reservada hoy: KP560122.
- Marca de agua (2026-12-05): `public/images/watermark/watermark.png` (fondo blanco opaco; se le quita al aplicarla), arriba a la izquierda y del mismo tamano relativo (18,5% del ancho) en las fotos de todas las fichas. Las fotos del origen traian marca vieja de dos tipos (logo dorado translucido y placa blanca cuadrada con el mismo logo al ~58%): se quitaron antes de ponerla, la placa invirtiendo la mezcla y el logo rellenando el fondo. En unas pocas fotos queda un resto visible bajo la marca nueva (118537303/04, 556855/01, 556855/04, 593560/06-09 y 14, 602950/10 y 24, 149637085/03). El proceso no esta en el repo: al importar fotos nuevas, aplicarla igual.
- Compartir (`ShareButton`, junto al titulo de la ficha): copia origen + ruta (sin parametros ni anclas) y lo confirma con un aviso flotante y una region `status`.
- Decisiones del cliente en la ficha: sin boton "Volver", sin etiquetas sobre el titulo, sin boton "Como llegar" y datos principales en pildoras pequenas. Toda tarjeta lleva `OperationBadge` (Venta, Arriendo o Arriendo temporal), sin etiqueta "Destacada" (`highlighted` solo elige las del slider), y los arriendos muestran su periodo (`priceSuffix`). El dorado metalizado (`hx-metal`, `hx-metal-text`) es un degradado liso, sin tramas.
- Formulario: nombre, telefono chileno (9 digitos) y mensaje, con temas en pildoras y sugerencias por tema (`MESSAGE_SUGGESTIONS`). Botones flotantes (`ContactDock`): subir (izquierda) y contacto rapido (derecha), este circular y sin texto visible en todas las paginas (decision del cliente); en la portada y la ficha aparece al bajar.
- CSP: React envuelve en `<svg style="display:none">` los fragmentos que llegan tarde dentro de un SVG; `style-src` permite solo ese atributo por hash (`'unsafe-hashes'`), nunca `'unsafe-inline'`. El footer es sincrono (las zonas llegan del layout) por la misma razon.
- CSP por nonce en `src/proxy.ts`: todas las rutas son dinámicas (`await connection()` en el layout). No usar `next/image` (agrega `style`); usar `shared/components/core/Media`.
- Datos: catalogo real en `src/data/properties` (un archivo por ficha, agregado en `index.ts`; origen: el KiteProp de la corredora), y solo `features/properties/services` lo importa. Lo que no tiene campo propio va en `attributes` (etiqueta y valor: se ve en la ficha y se busca) y el codigo en `reference`; no marcar banderas de `characteristics` que la ficha de origen no afirme. `src/mocks/properties.ts` es el catalogo de ejemplo SOLO para pruebas (alias en Vitest; `CATALOG=mock` en el build de e2e: nunca definirlo en Vercel). Formato `{ data, meta }` validado con `propertyRecordSchema`. El modelo público (`propertySchema`) excluye datos de clientes.
- La descripción HTML se parsea a bloques tipados (`parse-description.ts`). Nunca `dangerouslySetInnerHTML` salvo JSON-LD.
- Mapa: Leaflet + OpenStreetMap/OpenTopoMap, visible sin clic: `LazyMap` lo carga al acercarse a la pantalla (decision del cliente; la politica de cookies y de privacidad lo declaran). En tactil el arrastre se activa al tocar. Si se agregan otros terceros, pedir consentimiento antes.
- Contraste: `node scripts/contrast.mjs` debe seguir en verde al tocar tokens de `globals.css`.
- Los textos legales (`features/legal/content.ts`) son borrador: `LEGAL_IS_DRAFT` debe pasar a `false` solo tras revisión de un abogado.
- Privacidad (2026-11-29): rige la Ley 19.628 (respuesta en 2 dias habiles) y la 21.719 empieza el 15-10-2027. La 21.719 pide avisar incidentes "sin dilaciones indebidas" (art. 14 sexies), no en 72 horas como dice la plantilla. Si el formulario cambia de campos o destino, actualizar la politica de privacidad, los terminos y el aviso bajo el boton.

## Estado conocido

- JS inicial: home ~159 KB gzip y ficha ~151,2 KB (1,2 KB sobre el presupuesto: 0,4 por las flechas de fotos de las tarjetas relacionadas, que el cliente decidio mantener el 2026-11-28, y 0,8 por las paginas de error). Medido en navegadores modernos, sin polyfills. El runtime de React 19 + Next ya pesa ~130 KB, así que el presupuesto de 120 KB de la home no es alcanzable con este framework.
- Catalogo real desde el 2026-11-28: 9 propiedades cargadas (KP618243, KP618204, KP608491, KP605292, KP602950, KP593560, KP560124, KP560122 y KP556855); faltan las demas. Discrepancias del origen publicadas con el dato principal y por confirmar: KP560122 mezcla dos lotes (publicado el de $35.000.000 con luz y agua instaladas; el otro, de $30.000.000 por pozo, va como atributo); KP556855 dice 12 ha en "Superficie total" y 12,75 ha en el resto: se publica 12,75 ha, y su precio de $540.000.000 equivale a 12 ha a $45.000.000 por hectárea. KP593560 figura en Ciudad como Quinchao y su dirección es Achao: se publica Quinchao como comuna. Las fotos de algunas fichas traen el logo de la corredora en una esquina; son de la corredora y se dejan. KP602950: el texto del origen dice 2,53 ha y el detalle 25.000 m2; se publica 2,53 ha, por confirmar. Las fotos del origen traen una marca de agua pequeña arriba a la izquierda: confirmar con la corredora si hay originales sin ella. KP605292 es una isla con faro: el origen la clasifica como "Sitios" y se publica con el tipo "Isla" (pedido del cliente, 2026-11-29; icono en `Icon.tsx`); su ciudad es Castro (la del origen), aunque la isla queda junto a Isla Quinchao, y su precio es en UF. KP608491 es un negocio turistico (complejo de cabañas y domos mas residencia) a UF 18.400: su tipo "Negocio turístico" no tiene icono propio y usa el de casa; su superficie publicada son los 10.000 m² de los dos terrenos. En KP618204 el origen declara 120.340 m2 y 12,34 ha: se publica 12,34 ha, por confirmar con la corredora. No activar `ALLOW_INDEXING` hasta completar el catalogo y los textos legales (sin el, el sitio sale con noindex y robots lo bloquea).
- Despliegue (Vercel): `SITE_URL` y `ALLOW_INDEXING=true` en el entorno Production antes del build (robots y sitemap se generan al compilar). Sin `SITE_URL` se usa `VERCEL_PROJECT_PRODUCTION_URL`; los previews nunca se indexan (`resolveEnv` en `shared/lib/env.ts`). `archive/` esta en `.gitignore`.
- Preparacion para Vercel (2026-11-28): `engines.node` fijo en `24.x` (Vercel desactivo Node 20 el 1-10-2026; localmente se usa Node 20 y el build con 24 solo se ha probado, si acaso, en Vercel); region `gru1` en `vercel.json`; `app/error.tsx` y `app/global-error.tsx` para fallos de render; `resolveEnv` admite espacios y dominio sin https. El texto de privacidad nombra a Vercel y Sao Paulo: si cambian proveedor o region, actualizarlo.
- Pendientes: cargar el resto de las propiedades, confirmar la direccion (el KiteProp dice Putique; `SITE` dice Pasaje Zúñiga), dominio, RUT, domicilio legal y jurisdiccion en los textos legales (y `LEGAL_IS_DRAFT=false` tras revision de un abogado), validar con la corredora los textos de Sobre mi, mision, vision y servicios, plan de Vercel (Hobby es solo no comercial), proveedor de teselas si hay trafico real, `/raw/*.md`, Lighthouse y PageSpeed sobre produccion, CI y escaneo de secretos.
