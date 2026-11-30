import OperationBadge from "@/features/properties/components/OperationBadge";
import ReservedBadge from "@/features/properties/components/ReservedBadge";
import PublishedDate from "@/features/properties/components/PublishedDate";
import type { Property } from "@/features/properties/schemas/property";
import { placeLabel } from "@/features/properties/utils/geo";
import { priceSuffix } from "@/features/properties/utils/operation";
import { FEATURED } from "@/features/site/content";
import AppLink from "@/shared/components/core/AppLink";
import { buttonVariants } from "@/shared/components/core/Button";
import Media from "@/shared/components/core/Media";
import { SectionLabel } from "@/shared/components/core/Section";
import Carousel from "@/shared/components/ui/Carousel";
import Icon from "@/shared/components/ui/Icon";
import { buildPriceView } from "@/shared/lib/money";

type FeaturedSectionProps = {
  slides: Property[];
  /** Pesos por UF (para mostrar el equivalente), o null si no hay cotizacion. */
  uf: number | null;
};

/** Slider de propiedades destacadas, sin autoplay: la persona controla el ritmo. */
export default function FeaturedSection({ slides, uf }: FeaturedSectionProps) {
  if (slides.length === 0) return null;

  return (
    <section id="destacadas" aria-labelledby="destacadas-title" className="pt-12 md:pt-14">
      <div className="container-page">
        <div data-reveal className="mb-8 max-w-2xl">
          <SectionLabel>{FEATURED.label}</SectionLabel>
          <h2 id="destacadas-title" className="mt-4 text-title font-semibold">
            {FEATURED.title}
          </h2>
        </div>
        <Carousel
          label="Propiedades destacadas"
          count={slides.length}
          indicator="counter"
          className="h-[28rem] overflow-hidden rounded-[2.5rem] bg-sunken shadow-raised sm:h-[34rem] lg:h-[38rem]"
          trackClassName="absolute inset-0 h-full"
          indicatorClassName="absolute top-5 left-5 z-20 sm:top-7 sm:left-7"
          controlsClassName="absolute top-5 right-5 z-20 sm:top-auto sm:right-7 sm:bottom-7"
        >
          {slides.map((property) => {
            const image = property.images[0];
            const price = buildPriceView(property.price, property.currency, uf);
            return (
              <li key={property.id} className="relative h-full min-w-full">
                {image ? (
                  <Media
                    src={image.src}
                    alt={`${property.type.label} en venta en ${placeLabel(property)}: foto destacada`}
                    title={property.title}
                    width={1600}
                    height={1000}
                    sizes="(min-width: 1280px) 1216px, 100vw"
                    className="absolute inset-0 size-full object-cover"
                  />
                ) : null}
                {/* Degradado inferior: asienta la tarjeta y le da profundidad a la foto. */}
                <div aria-hidden="true" data-decorative className="hx-shade pointer-events-none absolute inset-0" />
                <div className="hx-glass-strong absolute inset-x-4 bottom-4 rounded-[1.75rem] p-5 text-ink sm:inset-x-auto sm:bottom-7 sm:left-7 sm:max-w-md sm:p-6">
                  <p className="flex flex-wrap gap-2 text-xs font-semibold">
                    {property.reserved ? <ReservedBadge /> : null}
                    <OperationBadge operation={property.operation} />
                    <span className="rounded-full bg-sunken px-3 py-1.5">{property.type.label}</span>
                  </p>
                  <h3 className="mt-3 line-clamp-2 text-xl leading-tight font-semibold sm:text-2xl">{property.title}</h3>
                  <p className="mt-2 flex items-center gap-1.5 text-sm text-ink">
                    <Icon name="pin" className="size-4 shrink-0 text-accent" />
                    {property.location.city.label}, {property.location.region}
                  </p>
                  <PublishedDate date={property.createdAt} className="mt-1" />
                  <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
                    <p>
                      <span className="block text-2xl leading-none font-bold sm:text-3xl">
                        {price.primary}
                        {priceSuffix(property.operation.slug) ? <span className="ml-1.5 text-sm font-semibold text-muted">{priceSuffix(property.operation.slug)}</span> : null}
                      </span>
                      {price.secondary ? <span className="mt-1 block text-sm text-muted">{price.secondary}</span> : null}
                    </p>
                    <AppLink
                      href={`/propiedades/${property.slug}`}
                      title={`Abrir la ficha, las fotos y el mapa de: ${property.title}`}
                      className={buttonVariants({ variant: "olive", size: "lg", className: "group hx-shine" })}
                    >
                      Ver propiedad
                      <Icon name="arrow-up-right" className="hx-nudge size-4" />
                    </AppLink>
                  </div>
                </div>
              </li>
            );
          })}
        </Carousel>
      </div>
    </section>
  );
}
