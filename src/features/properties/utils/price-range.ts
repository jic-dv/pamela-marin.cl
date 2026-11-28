import { PRICE_LIMITS } from "@/features/properties/constants";
import { formatNumber, formatPrice, formatPriceCompact } from "@/shared/lib/format";

/**
 * Rango de precio del buscador. Sin Zod: lo usan el schema de la URL (servidor) y los controles (cliente), asi la
 * regla vive en un solo lugar.
 */
export type PriceCurrency = "clp" | "uf";

/** En la URL la moneda solo aparece cuando es UF (pesos es el valor por defecto) y hay algun limite. */
export type PriceRange = { moneda?: "uf"; min?: number; max?: number };

const within = (value: number | undefined, currency: PriceCurrency) =>
  value !== undefined && Number.isInteger(value) && value >= PRICE_LIMITS[currency].min && value <= PRICE_LIMITS[currency].max ? value : undefined;

/** Descarta montos fuera de rango para la moneda e intercambia los limites si vienen al reves. */
export function normalizeRange(currency: PriceCurrency, min?: number, max?: number): PriceRange {
  let low = within(min, currency);
  let high = within(max, currency);
  if (low !== undefined && high !== undefined && low > high) [low, high] = [high, low];
  if (low === undefined && high === undefined) return {};
  return { ...(currency === "uf" ? { moneda: "uf" as const } : {}), ...(low !== undefined ? { min: low } : {}), ...(high !== undefined ? { max: high } : {}) };
}

/** Texto de un campo (solo digitos) a numero. */
export function parseAmount(digits: string): number | undefined {
  return digits ? Number(digits) : undefined;
}

export function formatAmount(amount: number, currency: PriceCurrency): string {
  return currency === "uf" ? `UF ${formatNumber(amount)}` : formatPrice(amount, "CLP");
}

/** Aviso mientras se escribe: explica que se descartara o corregira al buscar. */
export function rangeHint(currency: PriceCurrency, min: string, max: string): string | undefined {
  const values = [parseAmount(min), parseAmount(max)];
  if (values.some((value) => value !== undefined && within(value, currency) === undefined)) {
    return `Usa montos desde ${formatAmount(PRICE_LIMITS[currency].min, currency)}.`;
  }
  const [low, high] = values;
  if (low !== undefined && high !== undefined && low > high) return "El mínimo supera al máximo: al buscar los intercambiamos.";
  return undefined;
}

/** Resumen corto para el boton del filtro y el chip de filtros activos. */
export function priceRangeLabel({ moneda, min, max }: PriceRange): string | undefined {
  const short = (value: number) => (moneda === "uf" ? formatAmount(value, "uf") : formatPriceCompact(value, "CLP"));
  if (min !== undefined && max !== undefined) return `${short(min)} - ${short(max)}`;
  if (min !== undefined) return `Desde ${short(min)}`;
  if (max !== undefined) return `Hasta ${short(max)}`;
  return undefined;
}
