import { PAGE_SIZE } from "@/features/properties/constants";
import type { Property } from "@/features/properties/schemas/property";
import type { SearchFilters } from "@/features/properties/schemas/search-params";
import { hasAmenity } from "@/features/properties/utils/amenities";
import { matchesQuery } from "@/features/properties/utils/search-text";
import { priceIn, priceInClp } from "@/shared/lib/money";

/** `uf` = pesos por UF; permite comparar cada propiedad con el rango en la moneda elegida (CLP o UF). */
export function filterProperties(items: readonly Property[], filters: SearchFilters, uf: number | null = null): Property[] {
  return items.filter((item) => {
    if (filters.q && !matchesQuery(item, filters.q)) return false;
    if (filters.op && item.operation.slug !== filters.op) return false;
    if (filters.tipo && item.type.slug !== filters.tipo) return false;
    if (filters.ciudad && item.location.city.slug !== filters.ciudad) return false;
    if (filters.min !== undefined || filters.max !== undefined) {
      // Sin cotizacion de la UF no se puede afirmar que quede fuera del rango en la otra moneda: se conserva.
      const value = priceIn(item.price, item.currency, filters.moneda === "uf" ? "UF" : "CLP", uf);
      if (value !== null && ((filters.min !== undefined && value < filters.min) || (filters.max !== undefined && value > filters.max))) return false;
    }
    // Sin el dato no se puede afirmar que cumpla el minimo: se excluye.
    const { bedrooms, bathrooms, parking, builtM2, landM2 } = item.facts;
    const minimums = [
      [filters.dorm, bedrooms],
      [filters.banos, bathrooms],
      [filters.estac, parking],
      [filters.m2c, builtM2],
      [filters.m2t, landM2],
    ] as const;
    if (minimums.some(([minimum, value]) => minimum !== undefined && (value ?? 0) < minimum)) return false;
    // Deben cumplirse todas las caracteristicas elegidas.
    if (filters.car && !filters.car.every((slug) => hasAmenity(item.features, slug))) return false;
    return true;
  });
}

export function sortProperties(items: readonly Property[], order: SearchFilters["orden"], uf: number | null = null): Property[] {
  const copy = [...items];
  const clp = (item: Property) => priceInClp(item.price, item.currency, uf) ?? item.price;
  switch (order) {
    case "precio-asc":
      return copy.sort((a, b) => clp(a) - clp(b));
    case "precio-desc":
      return copy.sort((a, b) => clp(b) - clp(a));
    case "recientes":
      return copy.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
}

export type Page<T> = { items: T[]; total: number; page: number; totalPages: number };

export function paginate<T>(items: readonly T[], requestedPage: number, pageSize: number = PAGE_SIZE): Page<T> {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const page = Math.min(Math.max(1, requestedPage), totalPages);
  return { items: items.slice((page - 1) * pageSize, page * pageSize), total: items.length, page, totalPages };
}

export type PageToken = number | "ellipsis";

/**
 * Ventana de paginas que se adapta al total: siempre primera y ultima, la actual con sus vecinas y
 * puntos suspensivos en los saltos. Con pocas paginas muestra todas.
 */
export function getPageWindow(current: number, total: number, siblings = 1): PageToken[] {
  if (total <= 5 + siblings * 2) return Array.from({ length: total }, (_, i) => i + 1);
  const start = Math.max(2, current - siblings);
  const end = Math.min(total - 1, current + siblings);
  const tokens: PageToken[] = [1];
  if (start > 2) tokens.push(start === 3 ? 2 : "ellipsis");
  for (let page = start; page <= end; page += 1) tokens.push(page);
  if (end < total - 1) tokens.push(end === total - 2 ? total - 1 : "ellipsis");
  tokens.push(total);
  return tokens;
}
