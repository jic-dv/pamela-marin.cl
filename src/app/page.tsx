import FeaturedSection from "@/features/properties/components/FeaturedSection";
import Hero from "@/features/properties/components/Hero";
import { ListingProvider } from "@/features/properties/components/ListingProvider";
import PropertyResults from "@/features/properties/components/PropertyResults";
import ResultsSkeleton from "@/features/properties/components/ResultsSkeleton";
import { parseSearchParams } from "@/features/properties/schemas/search-params";
import { buildHomeJsonLd } from "@/features/properties/services/json-ld";
import {
  getAllProperties,
  getFilterOptions,
  getLatestProperties,
} from "@/features/properties/services/properties";
import { buildSearchQuery } from "@/features/properties/utils/search-query";
import { HOME_KEYWORDS } from "@/features/seo/keywords";
import AboutSection from "@/features/site/components/AboutSection";
import ContactSection from "@/features/site/components/ContactSection";
// Seccion de drone en pausa (servicio aun sin implementar): descomentar este import y el uso en el JSX para volver a publicarla.
// import DroneSection from "@/features/site/components/DroneSection";
import PurposeSection from "@/features/site/components/PurposeSection";
import ServicesSection from "@/features/site/components/ServicesSection";
import StaffSection from "@/features/site/components/StaffSection";
import ValuationSection from "@/features/site/components/ValuationSection";
import { LISTING } from "@/features/site/content";
import JsonLd from "@/shared/components/core/JsonLd";
import Section from "@/shared/components/core/Section";
import { buildMetadata } from "@/shared/lib/seo";
import { getUfQuote } from "@/shared/lib/uf";
import type { Metadata } from "next";
import { Suspense } from "react";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const TITLE = "Propiedades en venta en Chiloé | Pamela Marín Propiedades";
const DESCRIPTION =
  "Terrenos, parcelas, campos y casas en venta en Chiloé y el sur de Chile, con precio, fotos y mapa. Venta y arriendo con la corredora Pamela Marín.";

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const filters = parseSearchParams(await searchParams);
  const query = buildSearchQuery(filters);
  const onlyPage = buildSearchQuery({ pagina: filters.pagina }) === query;
  // Filtros combinados no son paginas con demanda propia: noindex y canonical al listado base.
  if (query && !onlyPage)
    return buildMetadata({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      noindex: true,
    });
  // Cada pagina del listado con titulo propio, para no repetirlo.
  return buildMetadata({
    title: query ? `Propiedades en Chiloé, página ${filters.pagina} | Pamela Marín` : TITLE,
    description: query ? `Página ${filters.pagina}: ${DESCRIPTION}`.slice(0, 160) : DESCRIPTION,
    path: query ? `/?${query}` : "/",
    keywords: HOME_KEYWORDS,
  });
}

export default async function HomePage({ searchParams }: PageProps) {
  const filters = parseSearchParams(await searchParams);
  const [slides, options, all, quote] = await Promise.all([
    getLatestProperties(),
    getFilterOptions(),
    getAllProperties(),
    getUfQuote(),
  ]);
  const uf = quote?.value ?? null;

  return (
    <>
      <JsonLd data={buildHomeJsonLd(all)} />
      {/* El proveedor une el formulario del hero con el listado: spinner en el control pulsado e indicador en la lista. */}
      <ListingProvider>
        <Hero options={options} total={all.length} filters={filters} />
        <FeaturedSection slides={slides} uf={uf} />
        <Section
          id="propiedades"
          label={LISTING.label}
          title={LISTING.title}
          intro={LISTING.intro}
          compact
        >
          <Suspense fallback={<ResultsSkeleton />}>
            <PropertyResults filters={filters} uf={uf} />
          </Suspense>
        </Section>
      </ListingProvider>
      <AboutSection />
      <PurposeSection />
      <ServicesSection />
      <ValuationSection />
      {/* <DroneSection /> */}
      <StaffSection />
      <ContactSection />
    </>
  );
}
