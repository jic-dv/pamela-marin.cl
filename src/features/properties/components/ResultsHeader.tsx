import FilterIcon from "@/features/properties/components/FilterIcon";
import FilterLink from "@/features/properties/components/FilterLink";
import SortMenu from "@/features/properties/components/SortMenu";
import type { SearchFilters } from "@/features/properties/schemas/search-params";
import type { FilterOptions } from "@/features/properties/types";
import { activeChips } from "@/features/properties/utils/active-chips";
import { countActiveFilters, searchHref } from "@/features/properties/utils/search-query";
import Icon from "@/shared/components/ui/Icon";
import { cn } from "@/shared/lib/cn";

/** Sobre los resultados: los filtros aplicados (cada uno se quita de un toque) y el orden. */
export default function ResultsHeader({ filters, options }: { filters: SearchFilters; options: FilterOptions }) {
  const chips = activeChips(filters, options);

  const filtered = countActiveFilters(filters) > 0;

  return (
    // Angosto: solo aparece si hay chips que quitar (operacion y tipo se cambian en la barra; el orden, en la fija).
    <div className={cn("relative lg:flex lg:items-start lg:justify-between lg:gap-3", chips.length === 0 && "max-lg:hidden")}>
      <div className="flex min-w-0 items-center gap-2 max-lg:-mx-1 max-lg:overflow-x-auto max-lg:px-1 max-lg:py-1 max-lg:[scrollbar-width:none] lg:flex-wrap lg:pt-1.5">
        {chips.length > 0 ? (
          <ul aria-label="Filtros activos" className="flex shrink-0 gap-2 lg:shrink lg:flex-wrap">
            {chips.map((chip) => (
              <li key={chip.key} className="shrink-0">
                <FilterLink iconSpinner keepScroll href={chip.href} title={chip.title} className="group inline-flex min-h-9 items-center gap-2 rounded-full bg-accent px-3.5 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover">
                  {chip.label}
                  <FilterIcon>
                    <Icon name="close" className="size-4 transition-transform duration-300 group-hover:rotate-90" />
                  </FilterIcon>
                  <span className="sr-only">, quitar filtro</span>
                </FilterLink>
              </li>
            ))}
          </ul>
        ) : filtered ? null : (
          <p className="text-sm text-muted">Sin filtros aplicados</p>
        )}
        {filtered ? (
          <FilterLink keepScroll href={searchHref({ vista: filters.vista, por: filters.por })} title="Quitar todos los filtros de búsqueda" className="inline-flex min-h-9 shrink-0 items-center rounded-full px-3 text-sm font-semibold whitespace-nowrap text-link underline underline-offset-4 hover:bg-sunken">
            Limpiar todo
          </FilterLink>
        ) : null}
      </div>

      <div className="hidden shrink-0 lg:block">
        <SortMenu filters={filters} />
      </div>
    </div>
  );
}
