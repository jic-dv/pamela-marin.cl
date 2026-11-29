import { z } from "@/shared/lib/zod";

/**
 * Contrato del registro tal como lo entrega el origen de datos (formato `{ data, meta }`).
 * Los objetos son "loose": campos que el sitio no usa (cientos de flags de `characteristics`,
 * datos de cliente, etc.) se aceptan pero nunca llegan al modelo publico.
 * Las claves de `characteristics` son opcionales para que un mock pueda omitir los valores por defecto.
 */
export const characteristicsSchema = z.looseObject({
  surface: z.string().default(""),
  constructedSurface: z.string().default(""),
  numberOfFloors: z.string().default(""),
  bedrooms: z.string().default(""),
  bathrooms: z.string().default(""),
  numberOfParkingSpaces: z.string().default(""),
  hectares: z.number().default(0),
  frontageMeters: z.number().default(0),
  ggcc: z.number().default(0),
  yearOfConstruction: z.number().default(0),
  landShape: z.string().default(""),
  geography: z.string().default(""),
  typeOfHeating: z.string().default(""),
  hasHeating: z.boolean().default(false),
  hasParking: z.boolean().default(false),
  hasVisitorParking: z.boolean().default(false),
  hasKitchen: z.boolean().default(false),
  hasDiningRoom: z.boolean().default(false),
  hasLivingRoom: z.boolean().default(false),
  hasSuite: z.boolean().default(false),
  hasGuestBathroom: z.boolean().default(false),
  hasClosets: z.boolean().default(false),
  hasThermalPanel: z.boolean().default(false),
  hasWashingMachineConnection: z.boolean().default(false),
  hasGreenAreas: z.boolean().default(false),
  hasRunningWater: z.boolean().default(false),
  hasElectricity: z.boolean().default(false),
  hasInternetAccess: z.boolean().default(false),
  hasTelephoneLine: z.boolean().default(false),
  hasOffice: z.boolean().default(false),
  hasFlatSurface: z.boolean().default(false),
  isUrbanized: z.boolean().default(false),
});

/** Foto propia (public/images/propiedades) o remota por https. */
const photoPath = z.union([z.string().regex(/^\/images\/propiedades\/\d{1,9}\/\d{2,3}\.webp$/), z.url({ protocol: /^https$/ })]);

const namedEntity = z.looseObject({ id: z.number(), name: z.string() });

export const propertyRecordSchema = z.looseObject({
  id: z.string().regex(/^\d{1,9}$/),
  /** Codigo de la ficha en el sistema de la corredora (ej. "KP618243"). */
  reference: z.string().min(1).optional(),
  /** Codigo de la ficha principal cuando este aviso repite el mismo inmueble (SEO: canonica hacia ella). */
  duplicateOf: z.string().regex(/^\d{1,9}$/).optional(),
  /** Datos propios de cada propiedad que no tienen un campo fijo: se publican tal cual, como etiqueta y valor. */
  attributes: z.array(z.object({ label: z.string().min(1), value: z.string().min(1) })).default([]),
  propertyTitle: z.string().min(1),
  propertyDescription: z.string(),
  typeOfOperationId: z.string().min(1),
  typeOfPropertyId: z.string().min(1),
  currencyId: z.enum(["CLP", "UF"]),
  propertyPrice: z.number().nonnegative(),
  highlighted: z.boolean(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
  propertyStatus: z.looseObject({ id: z.string(), name: z.string() }),
  characteristics: characteristicsSchema,
  address: z.looseObject({
    addressPublic: z.string(),
    city: namedEntity,
    state: namedEntity,
    country: namedEntity,
    lat: z.string(),
    lng: z.string(),
  }),
  images: z.array(
    z.looseObject({
      id: z.string(),
      path: photoPath,
      number: z.number().int(),
    }),
  ),
});

export const propertiesResponseSchema = z.object({
  data: z.array(propertyRecordSchema),
  meta: z.looseObject({
    totalItems: z.number().int(),
    page: z.number().int(),
    limit: z.number().int(),
    totalPages: z.number().int(),
  }),
});

export type PropertyRecord = z.infer<typeof propertyRecordSchema>;
export type PropertyRecordInput = z.input<typeof propertyRecordSchema>;
export type PropertiesResponseInput = z.input<typeof propertiesResponseSchema>;
