import { STAFF } from "@/features/site/content";
import AppLink from "@/shared/components/core/AppLink";
import { buttonVariants } from "@/shared/components/core/Button";
import Media from "@/shared/components/core/Media";
import { SectionLabel } from "@/shared/components/core/Section";
import Icon from "@/shared/components/ui/Icon";
import { SITE, whatsappUrl } from "@/shared/constants/site";

/**
 * Equipo tecnico: recrea en HTML el afiche de regularizacion de la corredora, con la foto de la casa y las palabras
 * clave en dorado sobre un panel oscuro con filete.
 */
export default function StaffSection() {
  return (
    <section id="staff" aria-labelledby="staff-title" className="pb-20 md:pb-28">
      <div className="container-page">
        <div data-reveal className="on-dark grid grid-cols-[minmax(0,1fr)] items-center gap-2 rounded-[2rem] border border-gold/30 bg-linear-to-b from-ink to-forest-deep p-3 shadow-raised lg:grid-cols-[1.1fr_1fr] lg:gap-4">
          <div className="group overflow-hidden rounded-[1.5rem] border border-gold/30">
            <Media
              src={STAFF.image}
              alt={STAFF.imageAlt}
              title={STAFF.imageTitle}
              width={966}
              height={648}
              sizes="(min-width: 1280px) 620px, (min-width: 1024px) 52vw, 100vw"
              className="h-auto w-full transition-transform duration-700 ease-(--ease-standard) group-hover:scale-[1.04]"
            />
          </div>

          <div className="px-3 py-6 sm:p-8">
            <SectionLabel className="bg-white/10 text-gold">{STAFF.label}</SectionLabel>
            <h2 id="staff-title" className="mt-4 text-3xl leading-tight font-semibold sm:text-4xl">
              {STAFF.title.map((part) =>
                part.key ? (
                  <strong key={part.text} className="hx-metal-text font-bold">
                    {part.text}
                  </strong>
                ) : (
                  part.text
                ),
              )}
            </h2>
            <p className="mt-4 text-lg text-on-ink-muted">
              {STAFF.lead} <strong className="font-semibold text-gold">{STAFF.place}</strong>.
            </p>
            <ul aria-label={STAFF.servicesLabel} className="mt-6 flex flex-wrap gap-2">
              {STAFF.services.map((service) => (
                <li
                  key={service.name}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm ${service.key ? "border-gold/60 font-semibold text-on-ink" : "border-white/20 text-on-ink-muted"}`}
                >
                  <Icon name="check" className="size-4 text-gold" />
                  {service.name}
                </li>
              ))}
            </ul>
            <AppLink
              href={whatsappUrl(`Hola ${SITE.agentFirstName}, ${STAFF.message}`)}
              title="Escribir por WhatsApp sobre regularización, en una pestaña nueva"
              target="_blank"
              // En el telefono el texto puede partir en dos lineas: a 320 px no cabe en una.
              className={buttonVariants({ variant: "gold", size: "lg", className: "group hx-shine mt-8 min-h-14 w-full max-sm:px-4 max-sm:py-3 max-sm:text-center max-sm:leading-snug max-sm:whitespace-normal sm:w-auto" })}
            >
              <Icon name="whatsapp" className="hx-wiggle size-5 shrink-0" />
              {STAFF.cta}
            </AppLink>
          </div>
        </div>
      </div>
    </section>
  );
}
