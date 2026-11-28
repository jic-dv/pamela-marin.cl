import type { SearchFilters } from "@/features/properties/schemas/search-params";
import type { FilterOptions } from "@/features/properties/types";
import { AMENITIES } from "@/features/properties/utils/amenities";
import { priceRangeLabel } from "@/features/properties/utils/price-range";
import { searchHref } from "@/features/properties/utils/search-query";
import { formatArea } from "@/shared/lib/format";

export type Chip = { key: string; label: string; href: string; title: string };

/**
 * Filtros aplicados que se quitan con un toque. Operacion y tipo no aparecen: ya se ven marcados en la barra
 * superior, donde se cambian.
 */
export function activeChips(filters: SearchFilters, options: FilterOptions): Chip[] {
  const chips: Chip[] = [];
  const add = (key: string, label: string, patch: Partial<SearchFilters>, title = `Quitar el filtro: ${label}`) =>
    chips.push({ key, label, title, href: searchHref({ ...filters, pagina: 1, ...patch }) });

  if (filters.q) add("q", `"${filters.q}"`, { q: undefined }, `Quitar la búsqueda: ${filters.q}`);
  if (filters.ciudad) add("ciudad", options.cities.find((city) => city.value === filters.ciudad)?.label ?? filters.ciudad, { ciudad: undefined });
  const price = priceRangeLabel(filters);
  if (price) add("precio", price, { moneda: undefined, min: undefined, max: undefined });
  if (filters.dorm !== undefined) add("dorm", `${filters.dorm}+ dormitorios`, { dorm: undefined });
  if (filters.banos !== undefined) add("banos", `${filters.banos}+ baños`, { banos: undefined });
  if (filters.estac !== undefined) add("estac", `${filters.estac}+ estacionamientos`, { estac: undefined });
  if (filters.m2c !== undefined) add("m2c", `Construidos desde ${formatArea(filters.m2c)}`, { m2c: undefined });
  if (filters.m2t !== undefined) add("m2t", `Terreno desde ${formatArea(filters.m2t)}`, { m2t: undefined });
  for (const slug of filters.car ?? []) {
    const rest = (filters.car ?? []).filter((other) => other !== slug);
    add(`car-${slug}`, AMENITIES.find((amenity) => amenity.slug === slug)?.label ?? slug, { car: rest.length > 0 ? rest : undefined });
  }
  return chips;
}
