import type { Property } from "@/features/properties/schemas/property";
import type { IconName } from "@/shared/components/ui/Icon";
import { formatArea, formatNumber } from "@/shared/lib/format";

/** `text` para pildoras (se entiende solo); `value` para las tarjetas de la ficha, que ya muestran `label`. */
export type FactItem = { icon: IconName; text: string; value: string; label: string };

/** Datos numericos de la ficha, en el orden en que ayudan a decidir. Omite los que el origen no informa. */
export function getFactItems(property: Property): FactItem[] {
  const { facts } = property;
  const items: FactItem[] = [];
  if (facts.landM2) items.push({ icon: "superficie", text: formatArea(facts.landM2), value: formatArea(facts.landM2), label: "Terreno" });
  if (facts.builtM2) items.push({ icon: "casa", text: `${formatNumber(facts.builtM2)} m² construidos`, value: `${formatNumber(facts.builtM2)} m²`, label: "Construidos" });
  if (facts.bedrooms) items.push({ icon: "cama", text: `${facts.bedrooms} ${facts.bedrooms === 1 ? "dormitorio" : "dormitorios"}`, value: String(facts.bedrooms), label: "Dormitorios" });
  if (facts.bathrooms) items.push({ icon: "bano", text: `${facts.bathrooms} ${facts.bathrooms === 1 ? "baño" : "baños"}`, value: String(facts.bathrooms), label: "Baños" });
  if (facts.parking) items.push({ icon: "auto", text: `${facts.parking} ${facts.parking === 1 ? "estacionamiento" : "estacionamientos"}`, value: String(facts.parking), label: "Estacionamientos" });
  return items;
}
