import type { Property } from "@/features/properties/schemas/property";
import type { PropertyRecord } from "@/features/properties/schemas/property-record";
import { descriptionToText, parseDescription } from "@/features/properties/utils/parse-description";
import { slugify } from "@/features/properties/utils/slugify";

type Characteristics = PropertyRecord["characteristics"];

/** Banderas del origen que se publican como caracteristicas, con su etiqueta en lenguaje del usuario. */
const FEATURE_FLAGS = [
  ["hasRunningWater", "Agua"],
  ["hasElectricity", "Electricidad"],
  ["hasInternetAccess", "Internet"],
  ["hasTelephoneLine", "Línea telefónica"],
  ["hasFlatSurface", "Terreno plano"],
  ["isUrbanized", "Urbanizado"],
  ["hasKitchen", "Cocina"],
  ["hasDiningRoom", "Comedor"],
  ["hasLivingRoom", "Living"],
  ["hasSuite", "Dormitorio en suite"],
  ["hasGuestBathroom", "Baño de visitas"],
  ["hasClosets", "Closets"],
  ["hasThermalPanel", "Termopanel"],
  ["hasWashingMachineConnection", "Conexión para lavadora"],
  ["hasParking", "Estacionamiento"],
  ["hasVisitorParking", "Estacionamiento de visitas"],
  ["hasGreenAreas", "Áreas verdes"],
  ["hasOffice", "Oficinas"],
] as const satisfies readonly (readonly [keyof Characteristics, string])[];

/** Numero desde texto del origen; "" y 0 significan "sin dato". */
function toNumber(value: string | number): number | null {
  const parsed = typeof value === "number" ? value : Number(value.replace(",", "."));
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

const SMALL_WORDS = new Set(["a", "al", "con", "de", "del", "el", "en", "la", "las", "lo", "los", "o", "y"]);

/** Titulos del origen escritos en mayusculas se pasan a "Title Case" en espanol (preposiciones en minuscula). */
export function normalizeTitle(raw: string): string {
  const title = raw.trim().replace(/\s+/g, " ");
  const letters = title.replace(/[^\p{L}]/gu, "");
  const upper = title.replace(/[^\p{Lu}]/gu, "");
  if (letters.length < 8 || upper.length / letters.length < 0.8) return title;
  return title
    .toLowerCase()
    .split(" ")
    .map((word, index) => (index > 0 && SMALL_WORDS.has(word) ? word : word.charAt(0).toUpperCase() + word.slice(1)))
    .join(" ");
}

export function toProperty(record: PropertyRecord): Property {
  const c = record.characteristics;
  const hectares = toNumber(c.hectares);
  const surface = toNumber(c.surface);
  const description = parseDescription(record.propertyDescription);

  const features: string[] = FEATURE_FLAGS.filter(([key]) => c[key] === true).map(([, label]) => label);
  if (c.hasHeating) features.unshift(c.typeOfHeating ? `Calefacción (${c.typeOfHeating.toLowerCase()})` : "Calefacción");
  if (c.geography) features.push(`Entorno: ${c.geography.toLowerCase()}`);
  if (c.landShape) features.push(`Terreno ${c.landShape.toLowerCase()}`);

  const slug = `${slugify(record.propertyTitle, 60)}-${record.id}`;

  return {
    id: record.id,
    slug,
    title: normalizeTitle(record.propertyTitle),
    description,
    summary: descriptionToText(description),
    operation: { slug: slugify(record.typeOfOperationId), label: record.typeOfOperationId },
    type: { slug: slugify(record.typeOfPropertyId), label: record.typeOfPropertyId },
    currency: record.currencyId,
    price: record.propertyPrice,
    highlighted: record.highlighted,
    status: record.propertyStatus.name === "Vendida" ? "vendida" : record.propertyStatus.name === "Reservada" ? "reservada" : "activa",
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
    location: {
      publicName: record.address.addressPublic.trim(),
      city: { slug: slugify(record.address.city.name), label: record.address.city.name },
      region: record.address.state.name,
      lat: Number(record.address.lat),
      lng: Number(record.address.lng),
    },
    facts: {
      landM2: surface ?? (hectares ? hectares * 10_000 : null),
      builtM2: toNumber(c.constructedSurface),
      hectares,
      bedrooms: toNumber(c.bedrooms),
      bathrooms: toNumber(c.bathrooms),
      parking: toNumber(c.numberOfParkingSpaces),
      floors: toNumber(c.numberOfFloors),
      commonExpenses: toNumber(c.ggcc),
    },
    features: [...new Set(features)],
    attributes: record.attributes,
    reference: record.reference ?? null,
    duplicateOf: record.duplicateOf,
    images: [...record.images]
      .sort((a, b) => a.number - b.number || Number(a.id) - Number(b.id))
      .map((image) => ({ id: image.id, src: image.path })),
  };
}
