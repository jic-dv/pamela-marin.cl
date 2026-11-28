import AdvancedFilters from "@/features/properties/components/AdvancedFilters";
import FilterLink from "@/features/properties/components/FilterLink";
import FilterSidebar from "@/features/properties/components/FilterSidebar";
import LazyMap from "@/features/properties/components/LazyMap";
import ListingToolbar from "@/features/properties/components/ListingToolbar";
import Pagination from "@/features/properties/components/Pagination";
import PropertyCard from "@/features/properties/components/PropertyCard";
import ResultsFrame from "@/features/properties/components/ResultsFrame";
import ResultsHeader from "@/features/properties/components/ResultsHeader";
import SortMenu from "@/features/properties/components/SortMenu";
import ViewSwitch from "@/features/properties/components/ViewSwitch";
import type { SearchFilters } from "@/features/properties/schemas/search-params";
import { getAllProperties, getFilterOptions, searchProperties } from "@/features/properties/services/properties";
import { toMapMarker } from "@/features/properties/utils/map-marker";
import { countActiveFilters, countAdvancedFilters, NO_ADVANCED, searchHref } from "@/features/properties/utils/search-query";
import AppLink from "@/shared/components/core/AppLink";
import { buttonVariants } from "@/shared/components/core/Button";
import Icon from "@/shared/components/ui/Icon";
import { SITE, whatsappUrl } from "@/shared/constants/site";

type PropertyResultsProps = {
  filters: SearchFilters;
  /** Pesos por UF, o null si no hay cotizacion. */
  uf: number | null;
};

/**
 * Listado: la barra de filtros basicos arriba; debajo, la columna de filtros avanzados y los resultados en grilla,
 * en lista (tarjetas anchas) o sobre el mapa, con el paginado al final. Todo control es un FilterLink (spinner en el pulsado, URL real y rastreable).
 */
export default async function PropertyResults({ filters, uf }: PropertyResultsProps) {
  const [result, options, everything] = await Promise.all([searchProperties(filters, uf), getFilterOptions(), getAllProperties()]);
  const activeCount = countActiveFilters(filters);
  const asList = filters.vista === "lista";

  const markers = filters.vista === "mapa" ? result.all.map((property) => toMapMarker(property, uf)) : [];

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-3 lg:gap-8">
      <ListingToolbar filters={filters} options={options} everything={everything} total={result.total} />

      <div className="flex flex-col gap-3 lg:grid lg:grid-cols-[18rem_minmax(0,1fr)] lg:items-start lg:gap-8">
        <AdvancedFilters
          active={countAdvancedFilters(filters)}
          total={result.total}
          clearHref={searchHref({ ...filters, ...NO_ADVANCED, pagina: 1 })}
          actions={
            <>
              <SortMenu filters={filters} compact />
              <ViewSwitch filters={filters} compact />
            </>
          }
        >
          <FilterSidebar filters={filters} everything={everything} uf={uf} />
        </AdvancedFilters>

        <div id="resultados" className="grid min-w-0 scroll-mt-40 gap-3 lg:scroll-mt-28 lg:gap-5">
          <ResultsHeader filters={filters} options={options} />
          <div className="min-w-0">
        <ResultsFrame dim={result.items.length > 0}>
          {markers.length > 0 ? (
            <div className="mb-6">
              <LazyMap markers={markers} label={`Mapa con ${markers.length} propiedades`} />
            </div>
          ) : null}

          {result.items.length > 0 ? (
            <ul data-reveal data-view={filters.vista} className={asList ? "grid gap-5" : "grid gap-5 sm:grid-cols-2 xl:grid-cols-3"}>
              {result.items.map((property) => (
                <li key={property.id}>
                  <PropertyCard property={property} uf={uf} wide={asList} />
                </li>
              ))}
            </ul>
          ) : (
            <div data-reveal className="relative overflow-hidden rounded-[2rem] bg-deep p-8 text-on-deep sm:p-12">
              <span aria-hidden="true" className="grid size-14 place-items-center rounded-2xl bg-surface text-accent shadow-soft">
                <Icon name="search" className="size-6" />
              </span>
              <p className="mt-6 text-3xl font-semibold">Ninguna propiedad coincide con esa búsqueda</p>
              <p className="mt-2 max-w-xl text-on-deep-muted">Prueba con otras palabras, otra zona o un rango de precio más amplio, o cuéntanos qué buscas.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {activeCount > 0 ? (
                  <FilterLink href="/#propiedades" title="Volver a ver todas las propiedades sin filtros" className={buttonVariants({ variant: "primary", size: "lg" })}>
                    Quitar filtros
                  </FilterLink>
                ) : null}
                <AppLink
                  href={whatsappUrl(`Hola ${SITE.agentFirstName}, busco una propiedad y no la encontré en el sitio. ¿Me ayudas?`)}
                  title="Escribir por WhatsApp para pedir una búsqueda a medida, en una pestaña nueva"
                  target="_blank"
                  className={buttonVariants({ variant: "outline", size: "lg", className: "group" })}
                >
                  <Icon name="whatsapp" className="hx-wiggle size-5" />
                  Pedir una búsqueda a medida
                </AppLink>
              </div>
            </div>
          )}
        </ResultsFrame>

        {result.total > 0 ? <Pagination filters={filters} page={result.page} totalPages={result.totalPages} total={result.total} pageSize={filters.por} /> : null}
          </div>
        </div>
      </div>
    </div>
  );
}
