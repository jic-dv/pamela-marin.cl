import { getAllProperties } from "@/features/properties/services/properties";
import { priceSuffix } from "@/features/properties/utils/operation";
import { getCollections } from "@/features/seo/services";
import { SERVICES, STAFF } from "@/features/site/content";
import { SITE } from "@/shared/constants/site";
import { formatPrice } from "@/shared/lib/format";
import { absoluteUrl } from "@/shared/lib/seo";

// Google Search ignora llms.txt; se mantiene como resumen legible para otros sistemas.
export async function GET() {
  const [properties, collections] = await Promise.all([getAllProperties(), getCollections()]);
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.tagline}. Venta, arriendo y arriendo temporal de casas, departamentos, locales, terrenos y parcelas, con ficha completa y ubicacion exacta en el mapa.`,
    "",
    "## Como contactar",
    `- WhatsApp y telefono: ${SITE.phoneDisplay}`,
    `- Correo: ${SITE.email}`,
    `- Horario: ${SITE.hours}`,
    `- Opera desde: ${SITE.address.street}, ${SITE.address.city}, Region de ${SITE.address.region}`,
    `- Cobertura: ${SITE.coverageLabel}, Chile. Alianza con Rock Properties`,
    ...SITE.social.map((network) => `- ${network.label}: ${network.href}`),
    `- Perfil en ChilePropiedades: ${SITE.chilePropiedades}`,
    "",
    "## Servicios",
    ...SERVICES.map((service) => `- ${service.title}: ${service.text}`),
    `- ${STAFF.title} ${STAFF.place.toLowerCase()}: ${STAFF.groups.flatMap((group) => group.items.map((item) => item.name.toLowerCase())).join(", ")}. ${STAFF.closing}`,
    "",
    "## Paginas",
    `- [Inicio y listado de propiedades](${absoluteUrl("/")}): filtros por tipo, zona, precio en pesos o UF y dormitorios`,
    `- [Politica de privacidad](${absoluteUrl("/privacidad")})`,
    `- [Terminos y condiciones](${absoluteUrl("/terminos")})`,
    `- [Politica de cookies](${absoluteUrl("/cookies")})`,
    "",
    "## Busquedas por tipo y zona",
    ...collections.map(({ collection, properties: items }) => `- [${collection.h1}](${absoluteUrl(`/${collection.slug}`)}): ${items.length} publicaciones. ${collection.description}`),
    "",
    "## Propiedades",
    ...properties.map((property) => `- [${property.title}](${absoluteUrl(`/propiedades/${property.slug}`)}): ${property.type.label} en ${property.operation.label.toLowerCase()} en ${property.location.city.label}, ${formatPrice(property.price, property.currency)} ${priceSuffix(property.operation.slug)}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
