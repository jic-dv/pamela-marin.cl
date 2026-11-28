import { slugify } from "@/features/properties/utils/slugify";

/**
 * Caracteristicas por las que se puede filtrar. Las etiquetas son las que publica `toProperty`; "Estacionamiento"
 * queda fuera porque ya tiene su filtro por cantidad.
 */
const LABELS = [
  "Calefacción",
  "Agua",
  "Electricidad",
  "Internet",
  "Cocina",
  "Living",
  "Comedor",
  "Dormitorio en suite",
  "Baño de visitas",
  "Closets",
  "Termopanel",
  "Conexión para lavadora",
  "Estacionamiento de visitas",
  "Áreas verdes",
  "Oficinas",
  "Terreno plano",
  "Urbanizado",
  "Línea telefónica",
];

export const AMENITIES = LABELS.map((label) => ({ slug: slugify(label), label }));

/** "Calefacción (pellet)" cuenta como "Calefacción". */
export function hasAmenity(features: readonly string[], slug: string): boolean {
  const label = AMENITIES.find((amenity) => amenity.slug === slug)?.label;
  return label !== undefined && features.some((feature) => feature === label || feature.startsWith(`${label} (`));
}
