import type { Property } from "@/features/properties/schemas/property";
import type { MapMarker } from "@/features/properties/types";
import { getFactItems } from "@/features/properties/utils/facts";
import { priceSuffix } from "@/features/properties/utils/operation";
import { formatPriceCompact, formatShortDate } from "@/shared/lib/format";
import { imageData } from "@/shared/lib/image";
import { buildPriceView } from "@/shared/lib/money";

/** Datos de un pin y de su tarjeta, ya formateados en el servidor para no enviar la logica al navegador. */
export function toMapMarker(property: Property, uf: number | null): MapMarker {
  const photo = property.images[0];
  const price = buildPriceView(property.price, property.currency, uf);
  const { publicName, city, region, lat, lng } = property.location;

  return {
    id: property.id,
    title: property.title,
    href: `/propiedades/${property.slug}`,
    lat,
    lng,
    priceLabel: formatPriceCompact(property.price, property.currency),
    price: price.primary,
    priceNote: priceSuffix(property.operation.slug),
    priceAlt: price.secondary,
    operation: property.operation,
    reserved: property.reserved,
    type: property.type.label,
    published: formatShortDate(property.createdAt),
    place: [publicName, city.label, region].filter(Boolean).join(", "),
    facts: getFactItems(property)
      .slice(0, 2)
      .map((fact) => fact.text),
    image: photo ? imageData(photo.src, 496, 224, "248px") : null,
    thumb: photo ? imageData(photo.src, 96, 96, "40px") : null,
  };
}
