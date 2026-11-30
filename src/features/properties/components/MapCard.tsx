import OperationBadge from "@/features/properties/components/OperationBadge";
import ReservedBadge from "@/features/properties/components/ReservedBadge";
import type { MapMarker } from "@/features/properties/types";
import AppLink from "@/shared/components/core/AppLink";
import Icon from "@/shared/components/ui/Icon";

/**
 * Tarjeta compacta que se abre sobre un pin del mapa: foto principal, operacion, titulo, direccion, datos y precio.
 * Con `linked` toda la tarjeta lleva a la ficha (en la propia ficha no hace falta).
 * Se usan div y span: Leaflet trae estilos propios para `p` dentro de sus ventanas.
 */
export default function MapCard({ marker, linked }: { marker: MapMarker; linked: boolean }) {
  return (
    <article className="relative text-left text-ink">
      <div className="relative h-24 overflow-hidden bg-sunken">
        {marker.image ? (
          // eslint-disable-next-line @next/next/no-img-element -- atributos ya optimizados en el servidor (imageData)
          <img
            src={marker.image.src}
            srcSet={marker.image.srcSet}
            sizes={marker.image.sizes}
            width={marker.image.width}
            height={marker.image.height}
            alt={`Foto principal: ${marker.title}`}
            title={`${marker.type} en ${marker.place}`}
            decoding="async"
            className="size-full object-cover"
          />
        ) : null}
        <OperationBadge operation={marker.operation} className="absolute bottom-2 left-2" />
        {marker.reserved ? <ReservedBadge className="absolute top-2 left-2" /> : null}
      </div>
      <div className="grid gap-1 p-3">
        <div className="line-clamp-2 text-sm leading-snug font-semibold">{marker.title}</div>
        <div className="flex items-start gap-1 text-xs text-muted">
          <Icon name="pin" className="mt-px size-3.5 shrink-0 text-accent" />
          <span className="line-clamp-2">{marker.place}</span>
        </div>
        <div className="line-clamp-2 text-xs text-muted">{[marker.type, ...marker.facts].join(" · ")}</div>
        <div className="text-xs text-muted">Publicado: {marker.published}</div>
        <div className="mt-1 flex items-center justify-between gap-2 border-t border-line pt-2">
          <div className="min-w-0 leading-tight">
            <span className="block text-base font-bold">
              {marker.price}
              {marker.priceNote ? <span className="ml-1 text-xs font-semibold text-muted">{marker.priceNote}</span> : null}
            </span>
            {marker.priceAlt ? <span className="block text-xs text-muted">{marker.priceAlt}</span> : null}
          </div>
          {linked ? (
            <AppLink href={marker.href} title={`Abrir la ficha de: ${marker.title}`} className="hx-mapcard-link group after:absolute after:inset-0">
              <Icon name="arrow-right" className="hx-nudge-x size-4" />
              <span className="sr-only">Ver ficha</span>
            </AppLink>
          ) : null}
        </div>
      </div>
    </article>
  );
}
