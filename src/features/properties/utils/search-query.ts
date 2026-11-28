import type { SearchFilters } from "@/features/properties/schemas/search-params";

/**
 * Modulo sin Zod: lo importan Client Components. Serializa los filtros a una URL limpia
 * (omite valores por defecto) para que cada busqueda sea compartible y se pueda volver atras.
 */
export function buildSearchQuery(filters: Partial<SearchFilters>): string {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.op) params.set("op", filters.op);
  if (filters.tipo) params.set("tipo", filters.tipo);
  if (filters.ciudad) params.set("ciudad", filters.ciudad);
  const priced = filters.min !== undefined || filters.max !== undefined;
  if (priced && filters.moneda === "uf") params.set("moneda", "uf");
  if (filters.min !== undefined) params.set("min", String(filters.min));
  if (filters.max !== undefined) params.set("max", String(filters.max));
  for (const key of ["dorm", "banos", "estac", "m2c", "m2t"] as const) {
    if (filters[key] !== undefined) params.set(key, String(filters[key]));
  }
  if (filters.car?.length) params.set("car", filters.car.join(","));
  if (filters.orden && filters.orden !== "recientes") params.set("orden", filters.orden);
  if (filters.vista && filters.vista !== "grilla") params.set("vista", filters.vista);
  if (filters.pagina && filters.pagina > 1) params.set("pagina", String(filters.pagina));
  if (filters.por && filters.por !== 6) params.set("por", String(filters.por));
  return params.toString();
}

export function searchHref(filters: Partial<SearchFilters>): string {
  const query = buildSearchQuery(filters);
  return `/${query ? `?${query}` : ""}#propiedades`;
}

/** Filtros de la columna lateral en uso; cada caracteristica cuenta por separado. */
export function countAdvancedFilters(filters: SearchFilters): number {
  return [filters.dorm, filters.banos, filters.estac, filters.m2c, filters.m2t].filter((value) => value !== undefined).length + (filters.car?.length ?? 0);
}

export function countActiveFilters(filters: SearchFilters): number {
  // El rango de precio cuenta como un solo filtro.
  const basic = [filters.q, filters.op, filters.tipo, filters.ciudad, filters.min ?? filters.max].filter((value) => value !== undefined).length;
  return basic + countAdvancedFilters(filters);
}

/** Los filtros avanzados vacios, para limpiarlos de una vez. */
export const NO_ADVANCED = { dorm: undefined, banos: undefined, estac: undefined, m2c: undefined, m2t: undefined, car: undefined } as const;
