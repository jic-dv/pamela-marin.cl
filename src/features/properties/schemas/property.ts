import { z } from "@/shared/lib/zod";

const inlineSchema = z.object({ text: z.string(), bold: z.boolean(), italic: z.boolean() });

export const descriptionBlockSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("p"), children: z.array(inlineSchema) }),
  z.object({ type: z.literal("ul"), items: z.array(z.array(inlineSchema)) }),
]);

/**
 * Modelo publico que consume la UI. Es un recorte deliberado del registro de origen:
 * sin datos de clientes, observaciones internas ni identificadores de terceros.
 */
export const propertySchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  description: z.array(descriptionBlockSchema),
  summary: z.string(),
  operation: z.object({ slug: z.string(), label: z.string() }),
  type: z.object({ slug: z.string(), label: z.string() }),
  currency: z.enum(["CLP", "UF"]),
  price: z.number(),
  highlighted: z.boolean(),
  /** Reservada y vendida se siguen mostrando, cada una con su insignia. */
  status: z.enum(["activa", "reservada", "vendida"]),
  createdAt: z.string(),
  updatedAt: z.string(),
  location: z.object({
    publicName: z.string(),
    city: z.object({ slug: z.string(), label: z.string() }),
    region: z.string(),
    lat: z.number(),
    lng: z.number(),
  }),
  facts: z.object({
    landM2: z.number().nullable(),
    builtM2: z.number().nullable(),
    hectares: z.number().nullable(),
    bedrooms: z.number().nullable(),
    bathrooms: z.number().nullable(),
    parking: z.number().nullable(),
    floors: z.number().nullable(),
    commonExpenses: z.number().nullable(),
  }),
  features: z.array(z.string()),
  attributes: z.array(z.object({ label: z.string(), value: z.string() })),
  reference: z.string().nullable(),
  duplicateOf: z.string().optional(),
  images: z.array(z.object({ id: z.string(), src: z.string().min(1) })),
});

export type DescriptionBlock = z.infer<typeof descriptionBlockSchema>;
export type Inline = z.infer<typeof inlineSchema>;
export type Property = z.infer<typeof propertySchema>;
