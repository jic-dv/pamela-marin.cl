import "server-only";
import { cache as perRequest } from "react";
import { catalog } from "@/data/properties";
import { propertiesResponseSchema } from "@/features/properties/schemas/property-record";
import type { Property } from "@/features/properties/schemas/property";
import type { SearchFilters } from "@/features/properties/schemas/search-params";
import { filterProperties, paginate, sortProperties, type Page } from "@/features/properties/utils/filter-properties";
import { rankRelated } from "@/features/properties/utils/related";
import { toProperty } from "@/features/properties/utils/to-property";
import type { FilterOption, FilterOptions } from "@/features/properties/types";

/** Estados que se publican. "Activa" es el de siempre; "Reservada" y "Vendida" se muestran con su insignia. */
const PUBLISHED = new Set(["Activa", "Reservada", "Vendida"]);

let cache: Property[] | undefined;

/**
 * Unico punto de acceso a los datos. Hoy lee el catalogo local (en pruebas, el de ejemplo de `src/mocks`); para
 * pasar a una API se cambia esta funcion (fetch + el mismo `propertiesResponseSchema`) y nada mas se entera.
 */
async function loadAll(): Promise<Property[]> {
  cache ??= propertiesResponseSchema
    .parse(catalog)
    .data.filter((record) => PUBLISHED.has(record.propertyStatus.name))
    .map(toProperty);
  return cache;
}

/** Slider "Descubre nuevas propiedades": las publicadas mas recientes, de la ultima a la menos reciente. */
export async function getLatestProperties(limit = 6): Promise<Property[]> {
  const all = await loadAll();
  return sortProperties(all, "recientes").slice(0, limit);
}

export async function searchProperties(filters: SearchFilters, uf: number | null = null): Promise<Page<Property> & { all: Property[] }> {
  const all = await loadAll();
  const matches = sortProperties(filterProperties(all, filters, uf), filters.orden, uf);
  return { ...paginate(matches, filters.pagina, filters.por), all: matches };
}

export async function getPropertyBySlug(slug: string): Promise<Property | null> {
  const all = await loadAll();
  return all.find((item) => item.slug === slug) ?? null;
}

// El slug llega de la URL: se valida el formato antes de buscarlo.
const SLUG_FORMAT = /^[a-z0-9-]{1,100}$/;

/** Propiedad desde el parametro de ruta. Memoizada por request: la usan el layout, la pagina y la metadata. */
export const getPropertyFromParam = perRequest(async (slug: string): Promise<Property | null> => (SLUG_FORMAT.test(slug) ? getPropertyBySlug(slug) : null));

/** Propiedades parecidas a la de la ficha (tipo, zona y precio), para el carrusel del final. */
export async function getRelatedProperties(current: Property, uf: number | null = null, limit = 8): Promise<Property[]> {
  return rankRelated(await loadAll(), current, limit, uf);
}

export async function getAllProperties(): Promise<Property[]> {
  return loadAll();
}

/** Fichas para buscadores: sin los avisos que repiten un inmueble ya publicado. */
export async function getIndexableProperties(): Promise<Property[]> {
  return (await loadAll()).filter((item) => !item.duplicateOf);
}

/** Direccion que debe indexarse para una ficha: la propia o la de la ficha principal si es un duplicado. */
export async function getCanonicalPath(property: Property): Promise<string> {
  const main = property.duplicateOf ? (await loadAll()).find((item) => item.id === property.duplicateOf) : undefined;
  return `/propiedades/${(main ?? property).slug}`;
}

function countBy(items: readonly Property[], pick: (item: Property) => { slug: string; label: string; group?: string }): FilterOption[] {
  const map = new Map<string, FilterOption>();
  for (const item of items) {
    const { slug, label, group } = pick(item);
    const current = map.get(slug);
    if (current) current.count += 1;
    else map.set(slug, { value: slug, label, count: 1, group });
  }
  return [...map.values()].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, "es"));
}

export async function getFilterOptions(): Promise<FilterOptions> {
  const all = await loadAll();
  return {
    operations: countBy(all, (item) => item.operation),
    types: countBy(all, (item) => item.type),
    cities: countBy(all, (item) => ({ ...item.location.city, group: item.location.region })),
  };
}
