import FilterLink from "@/features/properties/components/FilterLink";
import FilterMenu from "@/features/properties/components/FilterMenu";
import { SORT_LABELS, SORT_OPTIONS } from "@/features/properties/constants";
import type { SearchFilters } from "@/features/properties/schemas/search-params";
import { menuOption, menuOptionState } from "@/features/properties/utils/menu-option";
import { searchHref } from "@/features/properties/utils/search-query";
import SortIcon from "@/shared/components/ui/SortIcon";
import { cn } from "@/shared/lib/cn";

/** Orden del listado. `compact`: solo el icono, para la barra fija de pantallas angostas. */
export default function SortMenu({ filters, compact = false }: { filters: SearchFilters; compact?: boolean }) {
  return (
    <FilterMenu label="Ordenar por" title="Cambiar el orden de las propiedades" icon="list" align="end" value={SORT_LABELS[filters.orden]} active={compact && filters.orden !== "recientes"} compactIcon={compact ? <SortIcon className="size-5" /> : undefined}>
      {SORT_OPTIONS.map((sort) => (
        <FilterLink
          key={sort}
          keepScroll
          href={searchHref({ ...filters, pagina: 1, orden: sort })}
          title={`Ordenar el listado: ${SORT_LABELS[sort].toLowerCase()}`}
          aria-current={filters.orden === sort ? "true" : undefined}
          className={cn(menuOption, menuOptionState(filters.orden === sort))}
        >
          {SORT_LABELS[sort]}
        </FilterLink>
      ))}
    </FilterMenu>
  );
}
