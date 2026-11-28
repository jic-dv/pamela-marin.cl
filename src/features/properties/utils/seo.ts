import type { Property } from "@/features/properties/schemas/property";
import { priceSuffix } from "@/features/properties/utils/operation";
import { SITE } from "@/shared/constants/site";
import { formatPrice } from "@/shared/lib/format";

const TITLE_MAX = 60;

/** "Casa en venta en Frutillar, $159.000.000 | Pamela Marín" ajustado a 60 caracteres. */
export function buildPropertyTitle(property: Property): string {
  const base = `${property.type.label} en ${property.operation.label.toLowerCase()} en ${property.location.city.label}`;
  const withPrice = `${base}, ${formatPrice(property.price, property.currency)}`;
  const candidates = [`${withPrice} | ${SITE.name}`, `${withPrice} | ${SITE.shortName}`, `${base} | ${SITE.name}`, `${base} | ${SITE.shortName}`];
  return candidates.find((candidate) => candidate.length <= TITLE_MAX) ?? base;
}

/** Description de 140-160 caracteres con los datos duros primero. */
export function buildPropertyDescription(property: Property): string {
  const lead = `${property.type.label} en ${property.operation.label.toLowerCase()} en ${property.location.city.label}, ${property.location.region}. ${[formatPrice(property.price, property.currency), priceSuffix(property.operation.slug)].filter(Boolean).join(" ")}.`;
  const room = 157 - lead.length - 1;
  const tail = property.summary.length > room ? `${property.summary.slice(0, room - 3).replace(/\s+\S*$/, "")}...` : property.summary;
  return `${lead} ${tail}`.trim();
}
