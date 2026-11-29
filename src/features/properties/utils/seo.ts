import type { Property } from "@/features/properties/schemas/property";
import { isInChiloe, placeLabel } from "@/features/properties/utils/geo";
import { priceSuffix } from "@/features/properties/utils/operation";
import { SITE } from "@/shared/constants/site";
import { formatArea, formatPrice } from "@/shared/lib/format";

const TITLE_MAX = 60;

/** "Terreno en venta en Quemchi, Chiloé: $12.500.000 | Pamela Marín", recortado a 60 caracteres. */
export function buildPropertyTitle(property: Property): string {
  const action = `${property.type.label} en ${property.operation.label.toLowerCase()} en`;
  const price = formatPrice(property.price, property.currency);
  const place = placeLabel(property);
  const city = property.location.city.label;
  const candidates = [
    `${action} ${place}: ${price} | ${SITE.shortName}`,
    `${action} ${place}: ${price}`,
    `${action} ${city}, ${price} | ${SITE.shortName}`,
    `${action} ${city}, ${price}`,
    `${action} ${place} | ${SITE.name}`,
    `${action} ${place} | ${SITE.shortName}`,
  ];
  return candidates.find((candidate) => candidate.length <= TITLE_MAX) ?? `${action} ${city}`;
}

/** Description de hasta 157 caracteres con los datos que se buscan primero: tipo, lugar, superficie y precio. */
export function buildPropertyDescription(property: Property): string {
  const zone = isInChiloe(property) ? "Chiloé" : property.location.region;
  const area = property.facts.landM2 ? `${formatArea(property.facts.landM2)}, ` : "";
  const price = [formatPrice(property.price, property.currency), priceSuffix(property.operation.slug)].filter(Boolean).join(" ");
  // Sin repetir cuando la comuna y la region se llaman igual ("Antofagasta, Antofagasta").
  const city = property.location.city.label;
  const place = zone === city ? city : `${city}, ${zone}`;
  const lead = `${property.type.label} en ${property.operation.label.toLowerCase()} en ${place}: ${area}${price}.`;
  const room = 157 - lead.length - 1;
  const tail = property.summary.length > room ? `${property.summary.slice(0, room - 3).replace(/\s+\S*$/, "")}...` : property.summary;
  return `${lead} ${tail}`.trim();
}
