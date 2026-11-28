import { z } from "@/shared/lib/zod";
import { normalizeRange } from "@/features/properties/utils/price-range";
import { BATHROOM_OPTIONS, BEDROOM_OPTIONS, BUILT_OPTIONS, LAND_OPTIONS, PAGE_SIZE, PAGE_SIZE_OPTIONS, PARKING_OPTIONS, SORT_OPTIONS, VIEW_OPTIONS } from "@/features/properties/constants";
import { AMENITIES } from "@/features/properties/utils/amenities";

const slug = z.string().regex(/^[a-z0-9-]{1,40}$/);
// Solo digitos: los limites por moneda se aplican despues, en normalizeRange.
const amount = z.string().regex(/^\d{1,11}$/).transform(Number).optional().catch(undefined);

/** Un numero de la URL que solo vale si es una de las opciones ofrecidas. */
const oneOf = <T extends number>(options: readonly T[]) =>
  z.coerce
    .number()
    .refine((value): value is T => (options as readonly number[]).includes(value))
    .optional()
    .catch(undefined);

/**
 * Cada parametro se valida por separado: uno invalido se descarta sin tumbar los demas.
 * La URL es entrada hostil hasta pasar por aqui.
 */
const rawFiltersSchema = z.object({
  op: slug.optional().catch(undefined),
  tipo: slug.optional().catch(undefined),
  ciudad: slug.optional().catch(undefined),
  // Busqueda libre: solo se usa para comparar texto y se muestra escapado por React.
  q: z
    .string()
    .trim()
    .max(60)
    .transform((value) => value || undefined)
    .optional()
    .catch(undefined),
  moneda: z.literal("uf").optional().catch(undefined),
  min: amount,
  max: amount,
  dorm: oneOf(BEDROOM_OPTIONS),
  banos: oneOf(BATHROOM_OPTIONS),
  estac: oneOf(PARKING_OPTIONS),
  m2c: oneOf(BUILT_OPTIONS),
  m2t: oneOf(LAND_OPTIONS),
  // Caracteristicas separadas por coma: se descartan las desconocidas y quedan en orden fijo, sin repetir.
  car: z
    .string()
    .max(400)
    .transform((value) => {
      const wanted = new Set(value.split(","));
      const known = AMENITIES.map((amenity) => amenity.slug).filter((slug) => wanted.has(slug));
      return known.length > 0 ? known : undefined;
    })
    .optional()
    .catch(undefined),
  orden: z.enum(SORT_OPTIONS).catch("recientes"),
  vista: z.enum(VIEW_OPTIONS).catch("grilla"),
  pagina: z.coerce.number().int().min(1).max(500).catch(1),
  por: z.coerce
    .number()
    .refine((value): value is (typeof PAGE_SIZE_OPTIONS)[number] => (PAGE_SIZE_OPTIONS as readonly number[]).includes(value))
    .catch(PAGE_SIZE),
});

export const searchFiltersSchema = rawFiltersSchema.transform(({ moneda, min, max, ...rest }) => ({ ...rest, ...normalizeRange(moneda ?? "clp", min, max) }));

export type SearchFilters = z.infer<typeof searchFiltersSchema>;

type RawSearchParams = Record<string, string | string[] | undefined>;

/** Toma el primer valor de cada clave y trata la cadena vacia como ausente (formularios GET sin JS). */
export function parseSearchParams(raw: RawSearchParams): SearchFilters {
  const flat: Record<string, string | undefined> = {};
  for (const [key, value] of Object.entries(raw)) {
    const first = Array.isArray(value) ? value[0] : value;
    flat[key] = first === "" ? undefined : first;
  }
  return searchFiltersSchema.parse(flat);
}
