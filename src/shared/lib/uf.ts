import "server-only";
import { z } from "@/shared/lib/zod";

/**
 * Valor de la UF en pesos desde una API publica de divisas. La UF tiene codigo ISO 4217 "CLF".
 * Todo ocurre en el servidor: el navegador nunca llama a la API ni recibe datos del visitante.
 */
export type UfQuote = {
  /** Pesos por una UF. */
  value: number;
  /** Fecha de la cotizacion (ISO). */
  date: string;
  /** Nombre de la fuente, para atribuirla en pantalla. */
  source: string;
  sourceUrl: string;
};

const exchangeRateSchema = z.object({
  result: z.literal("success"),
  time_last_update_utc: z.string(),
  rates: z.object({ CLP: z.number().positive() }),
});

const mindicadorSchema = z.object({
  serie: z.array(z.object({ fecha: z.string(), valor: z.number().positive() })).min(1),
});

/** mindicador publica la UF de varios dias (incluye fechas futuras): se usa la de hoy o la mas cercana anterior. */
export function pickUfFromSerie(serie: { fecha: string; valor: number }[], now: Date): { fecha: string; valor: number } | null {
  const dated = serie.map((entry) => ({ ...entry, time: new Date(entry.fecha).getTime() })).filter((entry) => Number.isFinite(entry.time));
  const past = dated.filter((entry) => entry.time <= now.getTime()).sort((a, b) => b.time - a.time);
  const chosen = past[0] ?? dated.sort((a, b) => a.time - b.time)[0];
  return chosen ? { fecha: chosen.fecha, valor: chosen.valor } : null;
}

async function fetchJson(url: string): Promise<unknown> {
  const response = await fetch(url, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(4000), headers: { accept: "application/json" } });
  if (!response.ok) throw new Error(`UF API ${response.status}`);
  return response.json();
}

let lastGood: UfQuote | null = null;
/** Hasta cuando no volver a llamar tras fallar las dos fuentes: asi una caida de terceros no frena cada pagina. */
let retryAfter = 0;
const PAUSE_MS = 60_000;

/** Cotizacion de la UF cacheada 1 hora. Si ambas APIs fallan se usa la ultima buena (o null: el sitio no muestra equivalentes) y no se insiste por un minuto. */
export async function getUfQuote(): Promise<UfQuote | null> {
  if (Date.now() < retryAfter) return lastGood;
  try {
    const data = exchangeRateSchema.parse(await fetchJson("https://open.er-api.com/v6/latest/CLF"));
    lastGood = { value: data.rates.CLP, date: new Date(data.time_last_update_utc).toISOString(), source: "Exchange Rate API", sourceUrl: "https://www.exchangerate-api.com" };
    return lastGood;
  } catch {
    // Se prueba el respaldo.
  }
  try {
    const data = mindicadorSchema.parse(await fetchJson("https://mindicador.cl/api/uf"));
    const entry = pickUfFromSerie(data.serie, new Date());
    if (entry) {
      lastGood = { value: entry.valor, date: new Date(entry.fecha).toISOString(), source: "mindicador.cl", sourceUrl: "https://mindicador.cl" };
      return lastGood;
    }
  } catch {
    // Sin cotizacion: se devuelve la ultima conocida.
  }
  retryAfter = Date.now() + PAUSE_MS;
  return lastGood;
}
