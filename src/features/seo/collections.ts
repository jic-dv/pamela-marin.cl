import type { Property } from "@/features/properties/schemas/property";
import { isInChiloe } from "@/features/properties/utils/geo";
import type { IconName } from "@/shared/components/ui/Icon";
import { formatArea, formatPrice } from "@/shared/lib/format";

/** Una pagina de busqueda se publica solo con al menos estas fichas: nunca paginas vacias o de una sola ficha. */
export const MIN_LISTINGS = 2;

export type Collection = {
  slug: string;
  /** Texto corto para enlaces del pie y migas. */
  label: string;
  h1: string;
  /** 50 a 60 caracteres. */
  title: string;
  /** 140 a 160 caracteres. */
  description: string;
  /** Texto propio de la pagina (no es una plantilla con una palabra cambiada). */
  intro: string[];
  keywords: string[];
  icon: IconName;
  matches: (property: Property) => boolean;
};

const isType = (property: Property, ...types: string[]) => types.includes(property.type.slug);
/** Todas las paginas de busqueda son de venta: un arriendo no debe aparecer en ellas. */
const isSale = (property: Property) => property.operation.slug === "venta";
const PRICE_BAND = 50_000_000;
const FIELD_M2 = 20_000;

export const COLLECTIONS: readonly Collection[] = [
  {
    slug: "terrenos-en-chiloe",
    label: "Terrenos en Chiloé",
    h1: "Terrenos en venta en Chiloé",
    title: "Terrenos en venta en Chiloé | Pamela Marín Propiedades",
    description: "Compra de terreno en Chiloé: sitios y terrenos en venta con precio, superficie, fotos y ubicación en el mapa. Contacto directo con Pamela Marín.",
    intro: [
      "Terrenos en venta en distintas comunas de Chiloé, desde sitios de media hectárea para construir hasta paños para proyectos de conservación o turismo.",
      "Cada ficha indica si el agua y la luz están instaladas o solo con factibilidad, el acceso y la superficie, para comparar antes de visitar.",
    ],
    keywords: ["Terrenos en Chiloé", "Terreno en Chiloé", "Compra de terreno en Chiloé", "Terrenos en el sur"],
    icon: "terreno",
    matches: (property) => isSale(property) && isInChiloe(property) && isType(property, "terreno"),
  },
  {
    slug: "parcelas-en-chiloe",
    label: "Parcelas en Chiloé",
    h1: "Parcelas en venta en Chiloé",
    title: "Parcelas en venta en Chiloé | Pamela Marín Propiedades",
    description: "Venta de parcelas en Chiloé y el sur de Chile: junto a lagos, fiordos y reservas naturales, con precios, fotos y mapa. Consulta con Pamela Marín.",
    intro: [
      "Parcelas en venta en Chiloé junto a lagos, fiordos y reservas de bosque nativo, para segunda vivienda, proyectos turísticos o conservación.",
      "En cada una se detalla el modelo de compra, el rol, el agua y la electricidad disponibles, además de su ubicación en el mapa.",
    ],
    keywords: ["Parcelas en Chiloé", "Venta de parcelas", "Parcelas en el sur de Chile", "Venta de parcelas en el sur de Chile"],
    icon: "terreno",
    matches: (property) => isSale(property) && isInChiloe(property) && isType(property, "parcela"),
  },
  {
    slug: "campos-en-chiloe",
    label: "Campos en Chiloé",
    h1: "Campos y predios agrícolas en venta en Chiloé",
    title: "Campos y predios agrícolas en Chiloé | Pamela Marín",
    description: "Venta de campo en Chiloé: predios agrícolas y campos de 2 hectáreas o más, con orilla de mar, ríos o bosque nativo, fotos, precio y ubicación.",
    intro: [
      "Campos y predios agrícolas en Chiloé de dos hectáreas o más: con orilla de playa, riachuelos, vertientes o bosque nativo, y vista a los canales.",
      "Una alternativa para ganadería, turismo de naturaleza o conservación en el sur de Chile. Revisa la superficie y los servicios de cada predio.",
    ],
    keywords: ["Campo en Chiloé", "Venta de campo", "Campo en el sur", "Agrícolas en Chiloé", "Campos agrícolas en Chiloé"],
    icon: "campo",
    matches: (property) => isSale(property) && isInChiloe(property) && (isType(property, "campo", "agricola") || (isType(property, "terreno", "parcela") && (property.facts.landM2 ?? 0) >= FIELD_M2)),
  },
  {
    slug: "casas-en-chiloe",
    label: "Casas en Chiloé",
    h1: "Casas en venta en Chiloé",
    title: "Casas en venta en Chiloé | Pamela Marín Propiedades",
    description: "Venta de casa en Chiloé: casas nuevas y amobladas en Ancud, Achao y Curaco de Vélez, con dormitorios, superficie, precio, fotos y ubicación.",
    intro: [
      "Casas en venta en Chiloé, desde casas nuevas hasta casas amobladas, con vista al mar o en entornos rurales de la isla.",
      "Si buscas una casa amoblada en el sur de Chile, revisa en cada ficha qué muebles y equipamiento se incluyen en la venta.",
    ],
    keywords: ["Casas en Chiloé", "Venta de casa en Chiloé", "Casa amoblada en el sur", "Casas amobladas en Chiloé"],
    icon: "casa",
    matches: (property) => isSale(property) && isInChiloe(property) && isType(property, "casa"),
  },
  {
    slug: "parcelas-y-terrenos-hasta-50-millones-en-chiloe",
    label: "Terrenos hasta $50 millones",
    h1: "Parcelas y terrenos en Chiloé hasta $50 millones",
    title: "Parcelas y terrenos en Chiloé por hasta $50 millones",
    description: "Terrenos y parcelas en Chiloé por hasta $50 millones: compara precios, superficie, agua y luz, con fotos y ubicación. Escríbenos por WhatsApp.",
    intro: [
      "Selección de terrenos y parcelas en Chiloé publicados por un máximo de $50.000.000, una forma de empezar un proyecto en el sur con una inversión acotada.",
      "El precio es el publicado en pesos chilenos; confirma disponibilidad, factibilidad de servicios y condiciones de venta antes de decidir.",
    ],
    keywords: ["Parcelas en Chiloé baratas", "Terrenos en Chiloé precio", "Parcelas a 50 millones", "Parcelas en el sur"],
    icon: "wallet",
    matches: (property) => isSale(property) && isInChiloe(property) && isType(property, "terreno", "parcela", "agricola") && property.currency === "CLP" && property.price <= PRICE_BAND,
  },
  {
    slug: "complejos-turisticos-en-los-lagos",
    label: "Complejos turísticos",
    h1: "Complejos turísticos y cabañas en venta en Los Lagos",
    title: "Complejos turísticos en venta en Los Lagos y Chiloé",
    description: "Complejo turístico en venta en Los Lagos: cabañas, domos y residencias equipadas en Chiloé, listas para operar. Fotos, precio y contacto directo.",
    intro: [
      "Complejos turísticos en venta en la Región de Los Lagos, con cabañas equipadas y domos para quienes quieren invertir en alojamiento en Chiloé.",
      "Revisa la regularización de las construcciones, el equipamiento incluido y la superficie del terreno en cada ficha.",
    ],
    keywords: ["Complejo turístico en Los Lagos", "Cabañas en venta en Chiloé", "Casa en Los Lagos"],
    icon: "agency",
    matches: (property) => isSale(property) && property.location.region === "Los Lagos" && isType(property, "negocio-turistico"),
  },
  {
    slug: "propiedades-en-el-sur-de-chile",
    label: "Propiedades en el sur",
    h1: "Propiedades en venta en el sur de Chile",
    title: "Propiedades en venta en el sur de Chile | Pamela Marín",
    description: "Venta en el sur de Chile: terrenos, parcelas, campos y casas en la Región de Los Lagos y Chiloé, con precio, fotos y mapa de cada propiedad.",
    intro: [
      "Propiedades en venta en el sur de Chile, en la Región de Los Lagos: Chiloé, Chaitén y Puerto Octay, con terrenos, parcelas, campos, casas y complejos turísticos.",
      "Pamela Marín acompaña la compra y la venta desde Quinchao, con difusión en portales inmobiliarios y coordinación de visitas.",
    ],
    keywords: ["Venta en el sur de Chile", "Terrenos en Los Lagos", "Terrenos en el sur", "Casa en Los Lagos", "Parcelas en el sur"],
    icon: "map",
    matches: (property) => isSale(property) && property.location.region === "Los Lagos",
  },
];

/** Resumen del inventario actual, calculado desde las fichas: cambia solo cuando cambian ellas. */
export function summarize(properties: readonly Property[]): string {
  const count = properties.length;
  const cities = [...new Set(properties.map((property) => property.location.city.label))].sort((a, b) => a.localeCompare(b, "es"));
  const places = cities.length > 1 ? `${cities.slice(0, -1).join(", ")} y ${cities.at(-1)}` : (cities[0] ?? "");
  const pesos = properties.filter((property) => property.currency === "CLP").map((property) => property.price);
  const areas = properties.flatMap((property) => (property.facts.landM2 ? [property.facts.landM2] : []));
  const parts = [`Hoy hay ${count} ${count === 1 ? "publicación" : "publicaciones"} en ${places}`];
  if (pesos.length > 0) parts.push(`precios en pesos desde ${formatPrice(Math.min(...pesos), "CLP")}`);
  if (areas.length > 0) {
    const [low, high] = [Math.min(...areas), Math.max(...areas)];
    parts.push(low === high ? `terrenos de ${formatArea(low)}` : `terrenos de ${formatArea(low)} a ${formatArea(high)}`);
  }
  return `${parts.join(", ")}.`;
}
