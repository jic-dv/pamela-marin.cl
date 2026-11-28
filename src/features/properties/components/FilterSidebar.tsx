import type { ReactNode } from "react";
import FilterLink from "@/features/properties/components/FilterLink";
import { BATHROOM_OPTIONS, BEDROOM_OPTIONS, BUILT_OPTIONS, LAND_OPTIONS, PARKING_OPTIONS } from "@/features/properties/constants";
import type { Property } from "@/features/properties/schemas/property";
import type { SearchFilters } from "@/features/properties/schemas/search-params";
import { AMENITIES, hasAmenity } from "@/features/properties/utils/amenities";
import { filterProperties } from "@/features/properties/utils/filter-properties";
import { searchHref } from "@/features/properties/utils/search-query";
import Collapsible from "@/shared/components/ui/Collapsible";
import Icon, { type IconName } from "@/shared/components/ui/Icon";
import { cn } from "@/shared/lib/cn";
import { formatArea } from "@/shared/lib/format";

/** Caracteristicas a la vista; el resto queda en "Ver mas". */
const VISIBLE_AMENITIES = 6;

type Option = {
  key: string;
  text: string;
  /** Describe el destino con otras palabras que el texto visible. */
  title: string;
  href: string;
  active: boolean;
  /** Propiedades que quedarian al elegirla, con el resto de filtros actuales. */
  count: number;
};

function Group({ title, icon, open = true, children }: { title: string; icon: IconName; open?: boolean; children: ReactNode }) {
  return (
    <Collapsible
      defaultOpen={open}
      title={`Mostrar u ocultar el filtro de ${title.toLowerCase()}`}
      className="border-t border-line"
      buttonClassName="min-h-12 gap-2.5 rounded-xl px-1 text-sm font-semibold"
      summary={
        <>
          <Icon name={icon} className="size-4 text-accent" />
          {title}
        </>
      }
    >
      <div className="pb-4">{children}</div>
    </Collapsible>
  );
}

const unavailable = "cursor-not-allowed border-dashed text-muted";

/** Minimos cortos ("2+") en una fila de pildoras. Una opcion sin resultados no es un enlace. */
function Chips({ label, options }: { label: string; options: Option[] }) {
  return (
    <ul aria-label={label} className="grid auto-cols-fr grid-flow-col gap-1">
      {options.map((option) => {
        const className = cn("flex min-h-11 w-full items-center justify-center rounded-full border text-sm font-semibold transition-colors duration-(--duration-enter)", option.active ? "border-ink bg-ink text-on-ink" : "border-line bg-surface");
        return (
          <li key={option.key}>
            {option.count > 0 || option.active ? (
              <FilterLink keepScroll href={option.href} title={option.title} aria-current={option.active ? "true" : undefined} className={cn(className, !option.active && "hover:border-accent/60 hover:bg-sunken")}>
                {option.text}
              </FilterLink>
            ) : (
              <span className={cn(className, unavailable)}>
                {option.text}
                <span className="sr-only">, sin resultados</span>
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Opciones en lista con su conteo; `multiple` las dibuja como casillas. */
function Rows({ label, options, multiple = false }: { label: string; options: Option[]; multiple?: boolean }) {
  return (
    <ul aria-label={label} className="grid gap-0.5 max-sm:grid-cols-2 max-sm:gap-x-2">
      {options.map((option) => {
        const className = "flex h-full min-h-11 items-center gap-2 rounded-xl px-1.5 text-sm leading-tight transition-colors duration-(--duration-enter) sm:gap-2.5 sm:px-2";
        const content = (
          <>
            <span
              aria-hidden="true"
              className={cn("grid size-5 shrink-0 place-items-center border-2 transition-colors", multiple ? "rounded-md" : "rounded-full", option.active ? "border-accent bg-accent text-on-accent" : "border-edge bg-surface text-transparent")}
            >
              <Icon name="check" className="size-3" />
            </span>
            <span className={cn("min-w-0 flex-1", option.active && "font-semibold")}>{option.text}</span>
            <span className="text-xs text-muted tabular-nums">{option.count}</span>
          </>
        );
        return (
          <li key={option.key}>
            {option.count > 0 || option.active ? (
              <FilterLink keepScroll href={option.href} title={option.title} aria-current={option.active ? "true" : undefined} className={cn(className, "hover:bg-sunken")}>
                {content}
              </FilterLink>
            ) : (
              <span className={cn(className, unavailable)}>
                {content}
                <span className="sr-only">, sin resultados</span>
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

type FilterSidebarProps = {
  filters: SearchFilters;
  /** Todas las propiedades, para contar cuantas dejaria cada opcion. */
  everything: Property[];
  uf: number | null;
};

/**
 * Filtros avanzados (columna lateral en escritorio, panel aparte en pantallas angostas): dormitorios, baños,
 * estacionamientos, superficies y caracteristicas. Cada opcion es un enlace real, muestra cuantas propiedades deja
 * y no se ofrece si no deja ninguna.
 */
export default function FilterSidebar({ filters, everything, uf }: FilterSidebarProps) {
  const reset = { ...filters, pagina: 1 };
  const option = (patch: Partial<SearchFilters>, text: string, title: string, active: boolean): Option => {
    const next = { ...reset, ...patch };
    return { key: text, text, title, active, href: searchHref(next), count: filterProperties(everything, next, uf).length };
  };

  const minimum = (key: "dorm" | "banos" | "estac", values: readonly number[], noun: string) => [
    option({ [key]: undefined }, "Todos", `Sin mínimo de ${noun}`, filters[key] === undefined),
    ...values.map((value) => option({ [key]: value }, `${value}+`, `Ver propiedades con ${value} o más ${noun}`, filters[key] === value)),
  ];
  const surface = (key: "m2c" | "m2t", values: readonly number[], noun: string) => [
    option({ [key]: undefined }, "Cualquiera", `Sin mínimo de superficie ${noun}`, filters[key] === undefined),
    ...values.map((value) => option({ [key]: value }, `Desde ${formatArea(value)}`, `Ver propiedades con al menos ${formatArea(value)} de superficie ${noun}`, filters[key] === value)),
  ];

  const chosen = filters.car ?? [];
  // Solo las que existen en alguna propiedad (o ya estan elegidas); primero las elegidas y las que mas resultados dejan.
  const amenities = AMENITIES.filter((amenity) => chosen.includes(amenity.slug) || everything.some((property) => hasAmenity(property.features, amenity.slug)))
    .map((amenity) => {
      const active = chosen.includes(amenity.slug);
      const car = active ? chosen.filter((slug) => slug !== amenity.slug) : [...chosen, amenity.slug];
      const built = option({ car: car.length > 0 ? car : undefined }, amenity.label, active ? `Quitar la característica ${amenity.label}` : `Exigir la característica ${amenity.label}`, active);
      // Marcada, el conteo es el actual y no el que quedaria al quitarla.
      return active ? { ...built, count: filterProperties(everything, reset, uf).length } : built;
    })
    .sort((a, b) => Number(b.active) - Number(a.active) || b.count - a.count);

  const first = amenities.slice(0, VISIBLE_AMENITIES);
  const rest = amenities.slice(VISIBLE_AMENITIES);

  return (
    // En el panel de tablet los grupos van en dos columnas; en la columna lateral y en el telefono, en una.
    <div className="sm:max-lg:grid sm:max-lg:grid-cols-2 sm:max-lg:items-start sm:max-lg:gap-x-6">
      <Group title="Dormitorios" icon="cama">
        <Chips label="Dormitorios mínimos" options={minimum("dorm", BEDROOM_OPTIONS, "dormitorios")} />
      </Group>
      <Group title="Baños" icon="bano">
        <Chips label="Baños mínimos" options={minimum("banos", BATHROOM_OPTIONS, "baños")} />
      </Group>
      <Group title="Estacionamientos" icon="auto">
        <Chips label="Estacionamientos mínimos" options={minimum("estac", PARKING_OPTIONS, "estacionamientos")} />
      </Group>
      {/* Las superficies parten plegadas para que la columna no sea tan larga. */}
      <Group title="Superficie construida" icon="casa" open={filters.m2c !== undefined}>
        <Rows label="Superficie construida mínima" options={surface("m2c", BUILT_OPTIONS, "construida")} />
      </Group>
      <Group title="Superficie de terreno" icon="superficie" open={filters.m2t !== undefined}>
        <Rows label="Superficie de terreno mínima" options={surface("m2t", LAND_OPTIONS, "de terreno")} />
      </Group>
      {amenities.length === 0 ? null : (
        <Group title="Características" icon="sparkles">
          <Rows multiple label="Características" options={first} />
          {rest.length > 0 ? (
            <Collapsible
              title="Mostrar u ocultar el resto de las características"
              className="mt-1"
              buttonClassName="min-h-11 gap-2 rounded-xl px-2 text-sm font-semibold text-link hover:bg-sunken"
              summary={`Ver ${rest.length} más`}
              openSummary="Ver menos"
            >
              <Rows multiple label="Más características" options={rest} />
            </Collapsible>
          ) : null}
        </Group>
      )}
    </div>
  );
}
