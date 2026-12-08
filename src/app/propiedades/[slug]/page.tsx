import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/features/properties/components/Breadcrumbs";
import ContactCard from "@/features/properties/components/ContactCard";
import DescriptionBlocks from "@/features/properties/components/DescriptionBlocks";
import DetailSection from "@/features/properties/components/DetailSection";
import LazyMap from "@/features/properties/components/LazyMap";
import PropertyCard from "@/features/properties/components/PropertyCard";
import PublishedDate from "@/features/properties/components/PublishedDate";
import PropertyGallery from "@/features/properties/components/PropertyGallery";
import ShareButton from "@/features/properties/components/ShareButton";
import { buildPropertyJsonLd } from "@/features/properties/services/json-ld";
import { getCanonicalPath, getPropertyFromParam, getRelatedProperties } from "@/features/properties/services/properties";
import { getFactItems } from "@/features/properties/utils/facts";
import { placeLabel } from "@/features/properties/utils/geo";
import { toMapMarker } from "@/features/properties/utils/map-marker";
import { priceSuffix } from "@/features/properties/utils/operation";
import { SITE } from "@/shared/constants/site";
import { buildPropertyDescription, buildPropertyTitle } from "@/features/properties/utils/seo";
import AppLink from "@/shared/components/core/AppLink";
import { buttonVariants } from "@/shared/components/core/Button";
import JsonLd from "@/shared/components/core/JsonLd";
import { SectionLabel } from "@/shared/components/core/Section";
import CardCarousel from "@/shared/components/ui/CardCarousel";
import Icon, { isIconName } from "@/shared/components/ui/Icon";
import { formatPrice } from "@/shared/lib/format";
import { absoluteUrl, buildMetadata } from "@/shared/lib/seo";
import { getUfQuote } from "@/shared/lib/uf";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const property = await getPropertyFromParam((await params).slug);
  if (!property) return { title: "Propiedad no encontrada", robots: { index: false, follow: false } };
  return buildMetadata({
    title: buildPropertyTitle(property),
    description: buildPropertyDescription(property),
    path: await getCanonicalPath(property),
    keywords: [`${property.type.label} en ${property.location.city.label}`, `${property.type.label} en venta en ${placeLabel(property)}`, SITE.name],
  });
}

export default async function PropertyPage({ params }: PageProps) {
  const property = await getPropertyFromParam((await params).slug);
  if (!property) notFound();

  const facts = getFactItems(property);
  const quote = await getUfQuote();
  const uf = quote?.value ?? null;
  const related = await getRelatedProperties(property, uf);
  const pageUrl = absoluteUrl(`/propiedades/${property.slug}`);
  const typeIcon = isIconName(property.type.slug) ? property.type.slug : "casa";
  const place = `${property.location.publicName}, ${property.location.city.label}, ${property.location.region}`;
  const coords = `${property.location.lat},${property.location.lng}`;

  return (
    <>
      <article>
        <JsonLd data={buildPropertyJsonLd(property)} />

        <div className="bg-linear-to-b from-deep to-canvas pt-5 pb-8">
          <div className="container-page">
            <Breadcrumbs current={`${property.type.label} en ${property.location.city.label}`} icon={typeIcon} />

            <header className="mt-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
              <div className="max-w-4xl">
                <h1 className="hx-rise text-title font-semibold [--hx-delay:70ms]">{property.title}</h1>
                <p className="hx-rise mt-3 flex items-start gap-2 text-lg text-muted [--hx-delay:140ms]">
                  <Icon name="pin" className="mt-1 size-5 shrink-0 text-accent" />
                  {place}
                </p>
                <PublishedDate date={property.createdAt} className="hx-rise mt-2 pl-7 [--hx-delay:180ms]" />
              </div>
              <ShareButton
                path={`/propiedades/${property.slug}`}
                title={property.title}
                price={[formatPrice(property.price, property.currency), priceSuffix(property.operation.slug)].filter(Boolean).join(" ")}
                code={property.reference ?? property.id}
                className="hx-rise [--hx-delay:220ms]"
              />
            </header>
          </div>
        </div>

        {/* Movil: galeria, contacto y detalle. Escritorio: contacto fijo a la derecha mientras se lee. */}
        <div className="container-page grid grid-cols-[minmax(0,1fr)] gap-6 pb-16 lg:grid-cols-[minmax(0,1fr)_23rem] lg:gap-x-8">
          <div className="min-w-0 lg:col-start-1 lg:row-start-1">
            <PropertyGallery property={property} />
          </div>

          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div className="lg:[@media(min-height:50rem)]:sticky lg:[@media(min-height:50rem)]:top-24">
              <ContactCard property={property} quote={quote} pageUrl={pageUrl} />
            </div>
          </div>

          <div className="min-w-0 space-y-6 lg:col-start-1 lg:row-start-2">
            {facts.length > 0 ? (
              <ul data-reveal aria-label="Datos principales" className="flex flex-wrap gap-2">
                {facts.map((fact) => (
                  <li key={fact.label} className="group hx-lift flex items-center gap-2.5 rounded-2xl border border-line bg-surface py-2 pr-4 pl-2 shadow-soft">
                    <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent text-on-accent transition-colors duration-(--duration-enter) group-hover:bg-ink">
                      <Icon name={fact.icon} className="hx-wiggle size-4" />
                    </span>
                    <span className="flex flex-col leading-tight">
                      <span className="text-xs text-muted">{fact.label}</span>
                      <span className="font-semibold">{fact.value}</span>
                    </span>
                  </li>
                ))}
              </ul>
            ) : null}

            <DetailSection id="descripcion" icon="document" title="Descripción de la propiedad">
              <DescriptionBlocks blocks={property.description} />
            </DetailSection>

            {property.features.length > 0 || property.attributes.length > 0 ? (
              <DetailSection id="caracteristicas" icon="list" title="Características">
                {property.attributes.length > 0 ? (
                  <dl className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {property.attributes.map((detail) => (
                      <div key={detail.label} className="rounded-2xl border border-line p-4">
                        <dt className="text-xs text-muted">{detail.label}</dt>
                        <dd className="font-semibold">{detail.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
                <ul className={`grid gap-3 sm:grid-cols-2 xl:grid-cols-3 ${property.attributes.length > 0 && property.features.length > 0 ? "mt-3" : ""}`}>
                  {property.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 rounded-2xl border border-line p-3 text-sm font-semibold transition-colors duration-(--duration-enter) hover:border-accent/40 hover:bg-deep">
                      <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-deep text-accent">
                        <Icon name="check" className="size-4" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </DetailSection>
            ) : null}

            <DetailSection id="ubicacion" icon="pin" title="Ubicación en el mapa">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-muted">{place}</p>
                <div className="flex flex-wrap gap-2">
                  <AppLink
                    href={`https://www.google.com/maps/search/?api=1&query=${coords}`}
                    title="Abrir esta ubicación en Google Maps, en una pestaña nueva"
                    target="_blank"
                    className={buttonVariants({ variant: "primary", className: "group hx-shine" })}
                  >
                    <Icon name="external" className="hx-nudge size-4" />
                    Abrir en Google Maps
                  </AppLink>
                </div>
              </div>
              <LazyMap
                label={`Mapa con la ubicación de ${property.title}`}
                markers={[toMapMarker(property, uf)]}
              />
            </DetailSection>
          </div>
        </div>
      </article>

      {related.length > 0 ? (
        <section aria-labelledby="relacionadas-title" className="border-t border-line bg-sunken py-16 md:py-20">
          <div className="container-page">
            <CardCarousel
              label="Propiedades relacionadas"
              count={related.length}
              header={
                <div data-reveal>
                  <SectionLabel className="bg-surface">Propiedades relacionadas</SectionLabel>
                  <h2 id="relacionadas-title" className="mt-4 text-title font-semibold">
                    También te puede interesar
                  </h2>
                  <p className="mt-2 max-w-xl text-muted">Elegidas por tipo, zona y precio parecidos a esta propiedad.{related.length > 3 ? " Desliza para ver más." : ""}</p>
                </div>
              }
            >
              {related.map((item) => (
                <li key={item.id}>
                  <PropertyCard property={item} uf={uf} swipe={false} />
                </li>
              ))}
            </CardCarousel>
          </div>
        </section>
      ) : null}
    </>
  );
}
