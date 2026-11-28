const LOCALE = "es-CL";

const clp = new Intl.NumberFormat(LOCALE, { style: "currency", currency: "CLP", maximumFractionDigits: 0 });
const uf = new Intl.NumberFormat(LOCALE, { style: "currency", currency: "CLF", minimumFractionDigits: 2, maximumFractionDigits: 2 });
const plain = new Intl.NumberFormat(LOCALE, { maximumFractionDigits: 2 });
const date = new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const shortDate = new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "short", year: "numeric", timeZone: "America/Santiago" });

/** Unica fuente de montos del sitio. CLP sin decimales, UF con 2. */
export function formatPrice(amount: number, currency: string): string {
  if (currency === "UF") return uf.format(amount).replace("CLF", "UF").trim();
  return clp.format(amount);
}

/** Version corta para pines de mapa: "$30 M" para montos desde un millon. */
export function formatPriceCompact(amount: number, currency: string): string {
  if (currency !== "CLP" || amount < 1_000_000) return formatPrice(amount, currency);
  const millions = amount / 1_000_000;
  return `$${plain.format(Math.round(millions * 10) / 10)} M`;
}

export function formatNumber(value: number): string {
  return plain.format(value);
}

/** Superficies: bajo 1 hectarea en m2, desde ahi en hectareas. */
export function formatArea(squareMeters: number): string {
  if (squareMeters >= 10_000) return `${plain.format(squareMeters / 10_000)} ha`;
  return `${plain.format(squareMeters)} m²`;
}

export function formatDate(iso: string): string {
  return date.format(new Date(iso));
}

/** Fecha corta en hora de Chile, con el mes abreviado: "27 oct. 2026". */
export function formatShortDate(iso: string): string {
  const parts = new Map(shortDate.formatToParts(new Date(iso)).map((part) => [part.type, part.value]));
  return `${parts.get("day")} ${(parts.get("month") ?? "").replace(/\.$/, "")}. ${parts.get("year")}`;
}
