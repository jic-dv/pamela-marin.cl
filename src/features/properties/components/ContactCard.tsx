import StatusBadge from "@/features/properties/components/StatusBadge";
import type { Property } from "@/features/properties/schemas/property";
import { priceSuffix } from "@/features/properties/utils/operation";
import AppLink from "@/shared/components/core/AppLink";
import { buttonVariants } from "@/shared/components/core/Button";
import Media from "@/shared/components/core/Media";
import VerifiedName from "@/shared/components/core/VerifiedName";
import Icon from "@/shared/components/ui/Icon";
import { SITE, whatsappUrl } from "@/shared/constants/site";
import { formatDate, formatPrice } from "@/shared/lib/format";
import { buildPriceView } from "@/shared/lib/money";
import type { UfQuote } from "@/shared/lib/uf";

type ContactCardProps = {
  property: Property;
  quote: UfQuote | null;
  /** URL publica de la ficha, para incluirla en los mensajes. */
  pageUrl: string;
};

const action = "group hx-shine min-h-14 w-full text-base shadow-soft transition-[background-color,color,border-color,translate,box-shadow] hover:-translate-y-0.5 hover:shadow-raised";
/** Los dos botones que comparten fila: menos relleno para que quepan en el telefono. */
const half = "gap-1.5 px-2 text-sm";

/**
 * Tarjeta de contacto de la ficha: la corredora arriba (foto y disponibilidad, sin horario), el precio con su equivalente (sin
 * fondo de color) y los canales: WhatsApp a lo ancho y debajo, lado a lado, llamar y enviar un correo.
 */
export default function ContactCard({ property, quote, pageUrl }: ContactCardProps) {
  const price = buildPriceView(property.price, property.currency, quote?.value ?? null);
  const suffix = priceSuffix(property.operation.slug);
  const ask = {
    activa: "¿Sigue disponible?",
    reservada: "Vi que está reservada, ¿me avisan si vuelve a estar disponible?",
    vendida: "Vi que está vendida, ¿tienen alguna parecida?",
  }[property.status];
  const question = `Hola ${SITE.agentFirstName}, me interesa esta propiedad: ${property.title} (${pageUrl}). ${ask}`;

  return (
    <aside aria-label="Precio y contacto" className="overflow-hidden rounded-[2rem] border border-line bg-surface shadow-raised">
      <div className="relative isolate overflow-hidden bg-forest p-5 text-on-ink">
        <span aria-hidden="true" data-decorative className="absolute -top-16 -right-12 -z-10 size-44 rounded-full border-[2rem] border-gold/15" />
        <span aria-hidden="true" data-decorative className="absolute -bottom-14 left-24 -z-10 size-28 rounded-full bg-gold/10" />
        <div className="flex items-center gap-4">
          <span className="relative size-20 shrink-0">
            <Media src={SITE.avatar} alt={SITE.avatarAlt} title={SITE.avatarTitle} width={160} height={160} sizes="80px" priority className="size-full rounded-full bg-surface object-cover shadow-raised ring-4 ring-gold/70" />
            <span aria-hidden="true" className="absolute right-0.5 bottom-0.5 size-5 rounded-full border-[3px] border-forest bg-online" />
          </span>
          <p className="min-w-0">
            <VerifiedName name={SITE.agent} className="text-xl leading-tight font-semibold" />
            <span className="block text-sm text-on-ink-muted">Corredora de propiedades</span>
          </p>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="px-1">
          <StatusBadge status={property.status} className="mb-3 px-4 py-2 text-sm" />
          <p className="text-sm font-medium text-muted">Precio de {property.operation.label.toLowerCase()}</p>
          <p className="mt-1 text-4xl leading-tight font-bold tracking-tight">
            {price.primary}
            {suffix ? <span className="ml-2 text-base font-semibold tracking-normal text-muted">{suffix}</span> : null}
          </p>
          {price.secondary ? <p className="mt-0.5 text-lg font-semibold text-muted">{price.secondary}</p> : null}
        </div>
        {price.secondary && quote ? (
          <p className="mt-2 px-1 text-xs text-muted">
            Valor referencial con la UF del {formatDate(quote.date)} ({formatPrice(quote.value, "CLP")}).
          </p>
        ) : null}

        <div className="mt-5 grid gap-3">
          <AppLink href={whatsappUrl(question)} title="Consultar esta propiedad por WhatsApp con la corredora, en una pestaña nueva" target="_blank" className={buttonVariants({ variant: "whatsapp", size: "lg", className: action })}>
            <Icon name="whatsapp" className="hx-wiggle size-6" />
            Consultar por WhatsApp
          </AppLink>
          <div className="grid grid-cols-2 gap-3">
            <AppLink href={SITE.phoneHref} title="Marcar el número de la corredora por esta propiedad" className={buttonVariants({ variant: "accent", size: "lg", className: `${action} ${half} hover:bg-ink` })}>
              <Icon name="phone" className="hx-wiggle size-4" />
              Llamar
            </AppLink>
            <AppLink
              href={`mailto:${SITE.email}?subject=${encodeURIComponent(`Consulta por: ${property.title}`)}&body=${encodeURIComponent(question)}`}
              title="Escribir a la corredora por esta propiedad"
              className={buttonVariants({ variant: "outline", size: "lg", className: `${action} ${half} hover:border-accent hover:bg-deep hover:text-link` })}
            >
              <Icon name="mail" className="hx-wiggle size-4" />
              Enviar correo
            </AppLink>
          </div>
        </div>

        {/* La fecha de publicacion va bajo el titulo de la ficha: aqui no se repite. */}
        <p className="mt-5 flex items-center justify-between gap-3 border-t border-line px-1 pt-4 text-sm">
          <span className="flex items-center gap-1.5 text-muted">
            <Icon name="document" className="size-4" />
            Código
          </span>
          <span className="font-semibold">{property.reference ?? `PM-${property.id}`}</span>
        </p>
      </div>
    </aside>
  );
}
