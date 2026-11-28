import type { Property } from "@/features/properties/schemas/property";
import { priceInClp } from "@/shared/lib/money";

/**
 * Ordena las propiedades por parecido a `current` (que se excluye): mismo tipo pesa mas que misma region, y esta
 * mas que misma comuna. A igual puntaje gana el precio mas cercano (en pesos; sin cotizacion de la UF, las de otra
 * moneda quedan al final del empate). Siempre devuelve hasta `limit` resultados aunque ninguna se parezca.
 */
export function rankRelated(items: readonly Property[], current: Property, limit: number, uf: number | null = null): Property[] {
  const base = priceInClp(current.price, current.currency, uf);
  const distance = (item: Property) => {
    const price = priceInClp(item.price, item.currency, uf);
    return base && price ? Math.abs(Math.log(price / base)) : Number.POSITIVE_INFINITY;
  };
  const score = (item: Property) =>
    (item.type.slug === current.type.slug ? 4 : 0) +
    (item.location.region === current.location.region ? 2 : 0) +
    (item.location.city.slug === current.location.city.slug ? 1 : 0);

  return items
    .filter((item) => item.id !== current.id)
    .map((item) => ({ item, score: score(item), distance: distance(item) }))
    .sort((a, b) => b.score - a.score || a.distance - b.distance || a.item.id.localeCompare(b.item.id))
    .slice(0, limit)
    .map(({ item }) => item);
}
