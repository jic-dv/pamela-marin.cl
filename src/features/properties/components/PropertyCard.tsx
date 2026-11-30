import CardPhotos from "@/features/properties/components/CardPhotos";
import OperationBadge from "@/features/properties/components/OperationBadge";
import ReservedBadge from "@/features/properties/components/ReservedBadge";
import PublishedDate from "@/features/properties/components/PublishedDate";
import type { Property } from "@/features/properties/schemas/property";
import { priceSuffix } from "@/features/properties/utils/operation";
import { getFactItems } from "@/features/properties/utils/facts";
import AppLink from "@/shared/components/core/AppLink";
import Icon, { isIconName } from "@/shared/components/ui/Icon";
import { imageData } from "@/shared/lib/image";
import { buildPriceView } from "@/shared/lib/money";
import { cx } from "@/shared/lib/cx";

type PropertyCardProps = {
  property: Property;
  /** Pesos por UF, o null si no hay cotizacion. */
  uf: number | null;
  /** Vista de lista: foto a la izquierda, resumen y mas datos. En movil se ve como una tarjeta normal. */
  wide?: boolean;
  /** Deslizar la foto con el dedo; se apaga dentro de un carrusel de tarjetas. */
  swipe?: boolean;
};

/**
 * Tarjeta de listado: fotos recorribles de alto fijo, datos en pildoras, fecha de publicacion y precio con su
 * equivalente en la otra moneda (CLP <-> UF). Todo el bloque lleva a la ficha. Al pasar el puntero la foto se
 * acerca, aparecen las flechas de fotos y la flecha inferior empuja hacia la ficha.
 */
export default function PropertyCard({ property, uf, wide = false, swipe = true }: PropertyCardProps) {
  const facts = getFactItems(property).slice(0, wide ? 5 : 3);
  const href = `/propiedades/${property.slug}`;
  const price = buildPriceView(property.price, property.currency, uf);
  const suffix = priceSuffix(property.operation.slug);

  return (
    <article
      // Sin relleno ni borde propios: la foto llega hasta el filo. El borde lo dibuja el bloque de datos.
      className={cx(
        "group hx-lift relative isolate flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-surface shadow-soft focus-within:shadow-raised",
        wide && "sm:flex-row",
      )}
    >
      {/* Alto fijo: todas las tarjetas normales muestran la foto con la misma medida. */}
      <div data-card-media className={cx("relative h-56 shrink-0 overflow-hidden bg-sunken", wide && "sm:h-auto sm:min-h-72 sm:w-[42%]")}>
        {property.images.length > 0 ? (
          <CardPhotos
            photos={property.images.map((photo) => imageData(photo.src, wide ? 640 : 384, wide ? 480 : 269))}
            label={`${property.type.label} en ${property.location.city.label}`}
            title={property.title}
            href={href}
            swipe={swipe}
          />
        ) : (
          <div className="grid size-full place-items-center text-muted">
            <Icon name={isIconName(property.type.slug) ? property.type.slug : "casa"} className="size-12" />
          </div>
        )}
        <div aria-hidden="true" data-decorative className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/30 to-transparent" />
        <p className="absolute top-3 right-3 left-3 flex flex-wrap items-start gap-2 text-xs font-semibold">
          {property.reserved ? <ReservedBadge /> : null}
          <OperationBadge operation={property.operation} />
          <span className="hx-glass-strong inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-ink">
            <Icon name={isIconName(property.type.slug) ? property.type.slug : "casa"} className="size-3.5 text-accent" />
            {property.type.label}
          </span>
        </p>
      </div>

      <div className={cx("flex flex-1 flex-col gap-3 rounded-b-[1.75rem] border-x border-b border-line px-5 pt-4 pb-5", wide && "sm:justify-center sm:rounded-r-[1.75rem] sm:rounded-bl-none sm:border-t sm:border-l-0 sm:px-6 sm:py-5")}>
        <h3 className={cx("line-clamp-2 min-h-[2.6em] leading-snug font-semibold", wide ? "text-lg sm:min-h-0 sm:text-2xl" : "text-base")}>
          <AppLink
            href={href}
            title={`Ver ficha completa, fotos y mapa: ${property.title}`}
            className="after:absolute after:inset-0 after:z-10 after:cursor-pointer after:rounded-[1.75rem] after:content-[''] focus-visible:after:outline-3 focus-visible:after:-outline-offset-3 focus-visible:after:outline-focus"
          >
            {property.title}
          </AppLink>
        </h3>
        <p className="flex items-center gap-1.5 text-sm text-muted">
          <Icon name="pin" className="size-4 shrink-0 text-accent" />
          {property.location.city.label}, {property.location.region}
        </p>
        {wide ? <p className="hidden text-muted sm:line-clamp-3">{property.summary}</p> : null}

        {facts.length > 0 ? (
          <ul className="flex flex-wrap gap-2 text-xs font-medium">
            {facts.map((fact) => (
              <li key={fact.label} className="inline-flex items-center gap-1.5 rounded-full bg-sunken px-3 py-1.5">
                <Icon name={fact.icon} className="size-3.5 text-accent" />
                {fact.text}
              </li>
            ))}
          </ul>
        ) : null}

        <PublishedDate date={property.createdAt} className="mt-auto" />

        <div className="flex items-end justify-between gap-3 border-t border-line pt-4">
          <p>
            <span className="block text-xs text-muted">Precio</span>
            <span className="block text-2xl leading-tight font-bold">
              {price.primary}
              {suffix ? <span className="ml-1.5 text-sm font-semibold whitespace-nowrap text-muted">{suffix}</span> : null}
            </span>
            {price.secondary ? <span className="block text-sm text-muted">{price.secondary}</span> : null}
          </p>
          <span aria-hidden="true" data-card-arrow className="pointer-events-none grid size-11 shrink-0 place-items-center rounded-full bg-olive text-white transition-colors duration-(--duration-enter) group-hover:bg-olive-hover">
            <Icon name="arrow-right" className="hx-nudge-x size-5" />
          </span>
        </div>
      </div>
    </article>
  );
}
