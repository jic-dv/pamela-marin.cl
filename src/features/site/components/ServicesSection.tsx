import { SERVICES, SERVICES_INTRO } from "@/features/site/content";
import AppLink from "@/shared/components/core/AppLink";
import { buttonVariants } from "@/shared/components/core/Button";
import { SectionLabel } from "@/shared/components/core/Section";
import Icon from "@/shared/components/ui/Icon";
import { SITE, whatsappUrl } from "@/shared/constants/site";

/** Servicios: encabezado fijo a la izquierda en escritorio y tarjetas 2x2 con icono animado al pasar el puntero. */
export default function ServicesSection() {
  return (
    <section id="servicios" aria-labelledby="servicios-title" className="py-20 md:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-16">
        <header data-reveal className="lg:sticky lg:top-32 lg:self-start">
          <SectionLabel>{SERVICES_INTRO.label}</SectionLabel>
          <h2 id="servicios-title" className="mt-4 text-title font-semibold">
            {SERVICES_INTRO.title}
          </h2>
          <p className="mt-3 text-lg text-muted">{SERVICES_INTRO.intro}</p>
          <AppLink href="/#contacto" title="Ir al formulario para contarnos qué necesitas" className={buttonVariants({ variant: "primary", size: "lg", className: "group mt-8" })}>
            {SERVICES_INTRO.cta}
            <Icon name="arrow-right" className="hx-nudge-x size-4" />
          </AppLink>
        </header>

        <ul data-reveal className="grid gap-5 sm:grid-cols-2">
          {SERVICES.map((service) => (
            <li
              key={service.title}
              className="group hx-lift relative flex flex-col overflow-hidden rounded-[1.75rem] border border-line bg-surface p-6 shadow-soft sm:p-7"
            >
              <span aria-hidden="true" className="grid size-14 place-items-center rounded-2xl bg-deep text-accent transition-colors duration-(--duration-enter) group-hover:bg-ink group-hover:text-on-ink">
                <Icon name={service.icon} className="hx-wiggle size-6" />
              </span>
              <h3 className="mt-6 text-xl font-semibold">{service.title}</h3>
              <p className="mt-2 text-muted">{service.text}</p>
              {/* El enlace cubre toda la tarjeta. */}
              <p className="mt-auto pt-5">
                <AppLink
                  href={whatsappUrl(`Hola ${SITE.agentFirstName}, ${service.message}`)}
                  title={`Escribir por WhatsApp sobre ${service.title.toLowerCase()}, en una pestaña nueva`}
                  target="_blank"
                  className="inline-flex min-h-11 items-center gap-2 font-semibold text-link after:absolute after:inset-0 after:rounded-[1.75rem] after:content-[''] focus-visible:after:outline-3 focus-visible:after:outline-focus"
                >
                  {service.cta}
                  <Icon name="arrow-right" className="hx-nudge-x size-4" />
                </AppLink>
              </p>
              {/* Linea de acento que crece al pasar el puntero (solo transform). */}
              <span aria-hidden="true" data-decorative className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-(--ease-standard) group-hover:scale-x-100" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
