import type { Property } from "@/features/properties/schemas/property";

/** Comunas de la provincia de Chiloe (slug). La region (Los Lagos) viene en cada ficha. */
const CHILOE = new Set(["ancud", "castro", "chonchi", "curaco-de-velez", "dalcahue", "puqueldon", "queilen", "quellon", "quemchi", "quinchao"]);

export function isInChiloe(property: Property): boolean {
  return CHILOE.has(property.location.city.slug);
}

/** "Quemchi, Chiloé" o solo la comuna: como la gente nombra el lugar al buscar. */
export function placeLabel(property: Property): string {
  return isInChiloe(property) ? `${property.location.city.label}, Chiloé` : property.location.city.label;
}
