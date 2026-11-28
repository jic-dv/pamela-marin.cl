import FilterIcon from "@/features/properties/components/FilterIcon";
import FilterLink from "@/features/properties/components/FilterLink";
import { PAGE_SIZE_OPTIONS } from "@/features/properties/constants";
import type { SearchFilters } from "@/features/properties/schemas/search-params";
import { getPageWindow } from "@/features/properties/utils/filter-properties";
import { searchHref } from "@/features/properties/utils/search-query";
import Icon from "@/shared/components/ui/Icon";
import { cn } from "@/shared/lib/cn";

type PaginationProps = {
  filters: SearchFilters;
  page: number;
  totalPages: number;
  total: number;
  pageSize: number;
};

const item = "flex size-10 items-center justify-center gap-1 rounded-full text-sm font-semibold tabular-nums transition-colors duration-(--duration-enter)";
const idle = "text-ink hover:bg-surface hover:shadow-soft";
const current = "bg-ink text-on-ink shadow-soft";
const disabled = "text-muted/50";

/** Paginado limpio: rango a la izquierda, paginas en una sola pildora al centro y cantidad por pagina a la derecha. */
export default function Pagination({ filters, page, totalPages, total, pageSize }: PaginationProps) {
  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);

  return (
    <div className="mt-14 grid items-center gap-5 md:grid-cols-[1fr_auto_1fr]">
      <p className="text-center text-sm text-muted md:text-left">
        Mostrando <span className="font-semibold text-ink">{from}</span> a <span className="font-semibold text-ink">{to}</span> de <span className="font-semibold text-ink">{total}</span>
      </p>

      {totalPages > 1 ? (
        <nav aria-label="Paginación del listado" className="justify-self-center">
          <ul className="inline-flex items-center gap-1 rounded-full bg-sunken p-1.5">
            <li>
              {page > 1 ? (
                <FilterLink iconSpinner rel="prev" href={searchHref({ ...filters, pagina: page - 1 })} title="Ir a la página anterior de resultados" className={cn(item, idle)}>
                  <FilterIcon>
                    <Icon name="arrow-left" className="size-4" />
                  </FilterIcon>
                  <span className="sr-only">Anterior</span>
                </FilterLink>
              ) : (
                <span aria-hidden="true" className={cn(item, disabled)}>
                  <Icon name="arrow-left" className="size-4" />
                </span>
              )}
            </li>
            {getPageWindow(page, totalPages).map((token, index) => (
              <li key={`${token}-${index}`}>
                {token === "ellipsis" ? (
                  <span aria-hidden="true" className={cn(item, "text-muted")}>
                    ...
                  </span>
                ) : (
                  <FilterLink
                    href={searchHref({ ...filters, pagina: token })}
                    title={`Ir a la página ${token} de resultados`}
                    aria-current={token === page ? "page" : undefined}
                    className={cn(item, token === page ? current : idle)}
                  >
                    {token}
                  </FilterLink>
                )}
              </li>
            ))}
            <li>
              {page < totalPages ? (
                <FilterLink iconSpinner rel="next" href={searchHref({ ...filters, pagina: page + 1 })} title="Ir a la página siguiente de resultados" className={cn(item, idle)}>
                  <FilterIcon>
                    <Icon name="arrow-right" className="size-4" />
                  </FilterIcon>
                  <span className="sr-only">Siguiente</span>
                </FilterLink>
              ) : (
                <span aria-hidden="true" className={cn(item, disabled)}>
                  <Icon name="arrow-right" className="size-4" />
                </span>
              )}
            </li>
          </ul>
        </nav>
      ) : (
        <span aria-hidden="true" />
      )}

      <nav aria-label="Propiedades por página" className="flex items-center justify-center gap-2 text-sm text-muted md:justify-self-end">
        <span>Por página</span>
        <ul className="inline-flex items-center gap-1 rounded-full bg-sunken p-1">
          {PAGE_SIZE_OPTIONS.map((size) => (
            <li key={size}>
              <FilterLink
                href={searchHref({ ...filters, pagina: 1, por: size })}
                title={`Mostrar ${size} propiedades por página`}
                aria-current={size === pageSize ? "true" : undefined}
                className={cn(item, "size-8 text-xs", size === pageSize ? current : idle)}
              >
                {size}
              </FilterLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
