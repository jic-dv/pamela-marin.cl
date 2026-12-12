import type { Property } from "@/features/properties/schemas/property";
import { getFactItems } from "@/features/properties/utils/facts";
import { formatPrice } from "@/shared/lib/format";

/** Sin tildes ni mayusculas, y sin puntos de miles ("159.000.000" y "159000000" son lo mismo). */
export function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/(\d)\.(?=\d{3})/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/** Todo lo que se puede buscar de una propiedad: textos, ubicacion, tipo, operacion, datos, servicios, precio y codigo. */
export function propertyText(property: Property): string {
  const description = property.description.flatMap((block) => (block.type === "p" ? [block.children] : block.items)).map((parts) => parts.map((part) => part.text).join(""));
  return normalizeText(
    [
      property.title,
      ...description,
      property.type.label,
      property.operation.label,
      property.location.publicName,
      property.location.city.label,
      property.location.region,
      ...property.features,
      ...property.attributes.flatMap((attribute) => [attribute.label, attribute.value]),
      property.reference ?? "",
      ...getFactItems(property).flatMap((fact) => [fact.text, fact.label]),
      formatPrice(property.price, property.currency),
      String(property.price),
      property.currency,
      `PM-${property.id}`,
      property.highlighted ? "destacada" : "",
      property.status === "activa" ? "" : property.status,
    ].join(" "),
  );
}

/** Cada palabra buscada debe aparecer en algun dato de la propiedad (en cualquier orden). */
export function matchesQuery(property: Property, query: string): boolean {
  const text = propertyText(property);
  return normalizeText(query)
    .split(" ")
    .filter(Boolean)
    .every((term) => text.includes(term));
}
