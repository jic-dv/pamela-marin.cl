import { formatPrice } from "@/shared/lib/format";

export type Currency = "CLP" | "UF";

export type PriceView = {
  /** Precio en la moneda en que viene la propiedad. */
  primary: string;
  /** Equivalente en la otra moneda, o null si no hay cotizacion de la UF. */
  secondary: string | null;
  /** Moneda del equivalente, para etiquetarlo. */
  secondaryCurrency: Currency | null;
};

/** Precio en pesos para comparar y ordenar. Null si es UF y no hay cotizacion. */
export function priceInClp(amount: number, currency: Currency, uf: number | null): number | null {
  if (currency === "CLP") return amount;
  return uf ? Math.round(amount * uf) : null;
}

/** Monto expresado en `target`. Null si hace falta convertir y no hay cotizacion de la UF. */
export function priceIn(amount: number, currency: Currency, target: Currency, uf: number | null): number | null {
  if (currency === target) return amount;
  if (!uf) return null;
  return target === "CLP" ? Math.round(amount * uf) : amount / uf;
}

/**
 * Propiedad en CLP -> se muestra en CLP y su equivalente en UF.
 * Propiedad en UF -> se muestra en UF y su equivalente en CLP.
 * `uf` es el valor de una UF en pesos.
 */
export function buildPriceView(amount: number, currency: Currency, uf: number | null): PriceView {
  const primary = formatPrice(amount, currency);
  if (!uf) return { primary, secondary: null, secondaryCurrency: null };
  if (currency === "CLP") return { primary, secondary: `≈ ${formatPrice(amount / uf, "UF")}`, secondaryCurrency: "UF" };
  return { primary, secondary: `≈ ${formatPrice(Math.round(amount * uf), "CLP")}`, secondaryCurrency: "CLP" };
}
