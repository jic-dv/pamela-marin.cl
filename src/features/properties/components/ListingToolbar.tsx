import FilterIcon from "@/features/properties/components/FilterIcon";
import FilterLink from "@/features/properties/components/FilterLink";
import FilterMenu from "@/features/properties/components/FilterMenu";
import KeywordSearch from "@/features/properties/components/KeywordSearch";
import PriceDeckFilter from "@/features/properties/components/PriceDeckFilter";
import ScrollRow from "@/features/properties/components/ScrollRow";
import ViewSwitch from "@/features/properties/components/ViewSwitch";
import type { Property } from "@/features/properties/schemas/property";
import type { SearchFilters } from "@/features/properties/schemas/search-params";
import type { FilterOptions } from "@/features/properties/types";
import { priceRangeLabel } from "@/features/properties/utils/price-range";
import { menuOption, menuOptionState } from "@/features/properties/utils/menu-option";
import { searchHref } from "@/features/properties/utils/search-query";
import Icon, { isIconName, type IconName } from "@/shared/components/ui/Icon";
import { cn } from "@/shared/lib/cn";

/** Orden fijo de las operaciones. Solo se muestran las que tienen propiedades. */
const OPERATIONS: readonly { slug: string; label: string; icon: IconName }[] = [
  { slug: "venta", label: "Venta", icon: "wallet" },
  { slug: "arriendo", label: "Arriendo", icon: "key" },
  { slug: "arriendo-temporal", label: "Arriendo temporal", icon: "calendar" },
];

/** En telefono y tablet: una linea deslizable hasta el borde de la barra, desvanecida a la derecha para invitar a seguir. */
const scroller =
  "-mx-3 -my-1 flex gap-1.5 overflow-x-auto px-3 py-1 [scrollbar-width:none] max-lg:pr-10 max-lg:[mask-image:linear-gradient(90deg,black_calc(100%-2.5rem),transparent)] sm:-mx-4 sm:gap-2 sm:px-4 lg:mx-0 lg:my-0 lg:flex-wrap lg:overflow-visible lg:p-0";
/** Fila rotulada: el rotulo solo se ve desde xl (cada nav ya tiene su nombre accesible). */
const row = "min-w-0 xl:grid xl:grid-cols-[6.5rem_minmax(0,1fr)] xl:items-center";
const rowLabel = "hidden text-xs font-semibold tracking-[0.14em] text-muted uppercase xl:block";

type ListingToolbarProps = {
  filters: SearchFilters;
  options: FilterOptions;
  /** Todas las propiedades, para contar por tipo dentro de la operacion elegida. */
  everything: Property[];
  total: number;
};

/**
 * Barra superior del listado con los filtros basicos: titulo y total, buscador libre, operacion, tipo, zona y precio
 * (y el cambio de vista en pantallas anchas). Compacta en el telefono. Los avanzados van en FilterSidebar. Todo control es un enlace real (FilterLink).
 */
export default function ListingToolbar({ filters, options, everything, total }: ListingToolbarProps) {
  const reset = { ...filters, pagina: 1 };

  // Los tipos cuentan solo dentro de la operacion elegida, para que no prometan resultados que no hay.
  const inOperation = everything.filter((property) => !filters.op || property.operation.slug === filters.op);
  const types: { value: string | undefined; label: string; count: number; icon: IconName }[] = [
    { value: undefined, label: "Todas", count: inOperation.length, icon: "todas" },
    ...options.types.map((type) => ({
      value: type.value,
      label: type.label,
      count: inOperation.filter((property) => property.type.slug === type.value).length,
      icon: (isIconName(type.value) ? type.value : "casa") as IconName,
    })),
  ];
  const operations: { value: string | undefined; label: string; count: number; icon: IconName }[] = [
    { value: undefined, label: "Todas", count: everything.length, icon: "todas" },
    ...OPERATIONS.map((operation) => ({
      value: operation.slug,
      label: operation.label,
      count: options.operations.find((item) => item.value === operation.slug)?.count ?? 0,
      icon: operation.icon,
    })).filter((operation) => operation.count > 0),
  ];
  // Venta y arriendo tienen escalas de precio distintas: al cambiar de operacion se limpia el rango, y el tipo se
  // conserva solo si existe en la operacion nueva.
  const operationHref = (op: string | undefined) => {
    if (op === filters.op) return searchHref(reset);
    const keepType = everything.some((property) => (!op || property.operation.slug === op) && property.type.slug === filters.tipo);
    return searchHref({ ...reset, op, tipo: keepType ? filters.tipo : undefined, moneda: undefined, min: undefined, max: undefined });
  };

  const city = options.cities.find((item) => item.value === filters.ciudad);
  const regions = [...new Set(options.cities.map((item) => item.group))];
  const priceLabel = priceRangeLabel(filters);

  return (
    <div role="region" aria-label="Controles del listado" className="rounded-[1.75rem] border border-line bg-surface p-3 shadow-raised sm:p-4 lg:rounded-[2rem] lg:p-5">
      {/* Angosto: titulo y total en una linea (tablet) sobre el buscador. Ancho: todo en una fila. */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 px-1 lg:shrink-0 lg:flex-col lg:items-start lg:gap-x-0 lg:px-0">
          <h3 className="text-xl font-semibold tracking-tight lg:text-2xl">Busca tu Propiedad</h3>
          <p role="status" className="flex items-baseline gap-1.5">
            <span className="text-base font-bold text-accent tabular-nums lg:text-xl">{total}</span>{" "}
            <span className="text-sm text-muted">
              <span className="max-sm:sr-only">{total === 1 ? "propiedad " : "propiedades "}</span>
              {total === 1 ? "encontrada" : "encontradas"}
            </span>
          </p>
        </div>

        <div className="min-w-0 flex-1">
          <KeywordSearch filters={filters} />
        </div>

        <ViewSwitch filters={filters} className="hidden lg:flex" />
      </div>

      <div className="mt-2.5 grid grid-cols-[minmax(0,1fr)] gap-2.5 lg:mt-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:border-t lg:border-line lg:pt-4">
        <nav aria-label="Tipo de operación" className={row}>
          <span aria-hidden="true" className={rowLabel}>
            Operación
          </span>
          <ScrollRow className={scroller}>
            {operations.map((operation) => {
              const active = filters.op === operation.value;
              return (
                <li key={operation.label} className="shrink-0">
                  <FilterLink
                    iconSpinner
                    keepScroll
                    href={operationHref(operation.value)}
                    title={operation.value ? `Ver solo propiedades en ${operation.label.toLowerCase()}` : "Ver ventas y arriendos"}
                    aria-current={active ? "true" : undefined}
                    className={cn(
                      "group inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold lg:min-h-11 lg:px-5 transition-colors duration-(--duration-enter)",
                      active ? "bg-accent text-on-accent shadow-soft" : "bg-sunken text-ink hover:bg-deep",
                    )}
                  >
                    <FilterIcon>
                      <Icon name={operation.icon} className="hx-wiggle size-4" />
                    </FilterIcon>
                    {operation.label}
                    <span className={cn("text-xs font-medium tabular-nums", active ? "text-on-accent" : "text-muted")}>{operation.count}</span>
                  </FilterLink>
                </li>
              );
            })}
          </ScrollRow>
        </nav>

        <div className="relative grid grid-cols-2 items-start gap-2 sm:flex sm:flex-wrap lg:justify-end">
          <FilterMenu label="Zona" icon="pin" value={city?.label ?? "Todas"} active={Boolean(filters.ciudad)} panelClassName="lg:right-0 lg:left-auto lg:origin-top-right max-h-80 overflow-y-auto overscroll-contain [scrollbar-width:thin]">
            <FilterLink keepScroll href={searchHref({ ...reset, ciudad: undefined })} title="Ver propiedades de todas las zonas" aria-current={filters.ciudad ? undefined : "true"} className={cn(menuOption, menuOptionState(!filters.ciudad))}>
              Todas las zonas
            </FilterLink>
            {regions.map((region) => (
              <div key={region}>
                <p className="px-3.5 pt-3 pb-1 text-xs font-semibold text-muted">{region}</p>
                {options.cities
                  .filter((item) => item.group === region)
                  .map((item) => (
                    <FilterLink
                      key={item.value}
                      keepScroll
                      href={searchHref({ ...reset, ciudad: item.value })}
                      title={`Ver propiedades en ${item.label}`}
                      aria-current={filters.ciudad === item.value ? "true" : undefined}
                      className={cn(menuOption, menuOptionState(filters.ciudad === item.value))}
                    >
                      {item.label}
                      <span className="text-xs text-muted tabular-nums">{item.count}</span>
                    </FilterLink>
                  ))}
              </div>
            ))}
          </FilterMenu>

          <FilterMenu label="Precio" icon="wallet" value={priceLabel ?? "Cualquiera"} active={Boolean(priceLabel)} panelClassName="sm:w-[21rem] sm:p-4 lg:right-0 lg:left-auto lg:origin-top-right">
            {/* La key reinicia los campos cuando el rango cambia desde la URL (chip, buscador o volver atras). */}
            <PriceDeckFilter key={`${filters.moneda}-${filters.min}-${filters.max}`} filters={filters} />
          </FilterMenu>
        </div>

        <nav aria-label="Tipo de propiedad" className={cn(row, "lg:col-span-2")}>
          <span aria-hidden="true" className={rowLabel}>
            Tipo
          </span>
          <ScrollRow className={scroller}>
            {types.map((type) => {
              const active = filters.tipo === type.value;
              return (
                <li key={type.label} className="shrink-0">
                  <FilterLink
                    iconSpinner
                    keepScroll
                    href={searchHref({ ...reset, tipo: type.value })}
                    title={type.value ? `Ver solo propiedades de tipo ${type.label.toLowerCase()}` : "Ver propiedades de todos los tipos"}
                    aria-current={active ? "true" : undefined}
                    className={cn(
                      "group inline-flex min-h-10 items-center gap-2 rounded-full border py-1 pr-3.5 pl-1 text-sm font-semibold lg:min-h-11 lg:pr-4 lg:pl-1.5 transition-colors duration-(--duration-enter)",
                      active ? "border-ink bg-ink text-on-ink" : "border-line bg-surface text-ink hover:border-accent/50 hover:bg-sunken",
                    )}
                  >
                    <span aria-hidden="true" className={cn("grid size-7 place-items-center rounded-full lg:size-8", active ? "bg-gold text-ink" : "bg-deep text-accent")}>
                      <FilterIcon>
                        <Icon name={type.icon} className="hx-wiggle size-4" />
                      </FilterIcon>
                    </span>
                    {type.label}
                    <span className={cn("text-xs font-medium tabular-nums", active ? "text-on-ink-muted" : "text-muted")}>{type.count}</span>
                  </FilterLink>
                </li>
              );
            })}
          </ScrollRow>
        </nav>
      </div>
    </div>
  );
}
