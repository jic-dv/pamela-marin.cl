import FilterIcon from "@/features/properties/components/FilterIcon";
import FilterLink from "@/features/properties/components/FilterLink";
import { VIEW_OPTIONS } from "@/features/properties/constants";
import type { SearchFilters } from "@/features/properties/schemas/search-params";
import { searchHref } from "@/features/properties/utils/search-query";
import Icon, { type IconName } from "@/shared/components/ui/Icon";
import { cn } from "@/shared/lib/cn";

const VIEWS: Record<(typeof VIEW_OPTIONS)[number], { label: string; icon: IconName; title: string }> = {
  grilla: { label: "Grilla", icon: "todas", title: "Ver las propiedades en grilla" },
  lista: { label: "Lista", icon: "list", title: "Ver las propiedades una bajo otra, con más detalle" },
  mapa: { label: "Mapa", icon: "map", title: "Ver las propiedades ubicadas en un mapa" },
};

type ViewSwitchProps = {
  filters: SearchFilters;
  /** Solo iconos (el nombre queda para lectores de pantalla): para la barra fija de pantallas angostas. */
  compact?: boolean;
  className?: string;
};

/** Cambio de vista: grilla, lista o mapa. Se dibuja en la barra superior (ancha) y en la barra fija (angosta). */
export default function ViewSwitch({ filters, compact = false, className }: ViewSwitchProps) {
  return (
    <nav aria-label="Vista del listado" className={cn("flex shrink-0 gap-0.5 rounded-full bg-sunken p-1", className)}>
      {VIEW_OPTIONS.map((view) => {
        const active = filters.vista === view;
        return (
          <FilterLink
            key={view}
            iconSpinner
            keepScroll
            href={searchHref({ ...filters, vista: view })}
            title={VIEWS[view].title}
            aria-current={active ? "true" : undefined}
            className={cn(
              "group inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition-colors duration-(--duration-enter)",
              compact ? "size-9" : "min-h-11 px-4",
              active ? "bg-ink text-on-ink shadow-soft" : "text-muted hover:bg-surface hover:text-ink",
            )}
          >
            <FilterIcon>
              <Icon name={VIEWS[view].icon} className="hx-wiggle size-4" />
            </FilterIcon>
            <span className={compact ? "sr-only" : undefined}>{VIEWS[view].label}</span>
          </FilterLink>
        );
      })}
    </nav>
  );
}
