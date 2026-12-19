import SurveyArt from "@/features/site/components/SurveyArt";
import { VALUATION } from "@/features/site/content";
import AppLink from "@/shared/components/core/AppLink";
import { buttonVariants } from "@/shared/components/core/Button";
import Icon from "@/shared/components/ui/Icon";
import { SITE, whatsappUrl } from "@/shared/constants/site";

/**
 * Tasacion y topografia, en el tono del afiche de la corredora: ilustracion propia arriba (teodolito midiendo un lote
 * en Chiloe), titulo dorado con el profesional a cargo, los dos servicios en columnas con iconos, la experiencia y la
 * cobertura por provincias. Es el contenido de una pestana de `TeamSection`, que pone el fondo y el ancho.
 */
export default function ValuationSection() {
  const { panels, expert, coverage } = VALUATION;
  return (
    <>
      {/* Ilustracion: se recorta a los lados en pantallas angostas y se funde con la banda por abajo y por los lados. */}
      <div data-reveal className="hx-survey-art mx-auto h-44 max-w-[90rem] sm:h-72 lg:h-[24rem]">
        <SurveyArt label={VALUATION.illustration} />
      </div>

      <div className="container-page pb-14 lg:pb-20">
        <header data-reveal className="mx-auto -mt-4 max-w-3xl text-center">
          <div aria-hidden="true" className="mx-auto mb-6 h-px max-w-xl bg-gold/60" />
          <h2 id="tasacion-title" className="hx-metal-text text-[2.25rem] leading-[1.05] font-extrabold tracking-wide uppercase sm:text-5xl lg:text-6xl">
            {VALUATION.title}
          </h2>
          <p className="mt-3 text-lg tracking-wide sm:text-xl">
            <span className="sr-only">{expert.label} </span>
            {expert.name}
          </p>
          <p className="mt-4 text-on-ink-muted">{VALUATION.intro}</p>
        </header>

        <div data-reveal className="mt-10 grid gap-10 md:grid-cols-2 md:gap-0 md:divide-x md:divide-gold/50">
          {panels.map((panel) => (
            <article key={panel.title} className="flex flex-col md:px-8 lg:px-12 md:first:pl-0 md:last:pr-0">
              <h3 className="text-sm font-extrabold tracking-[0.14em] text-gold uppercase sm:text-base">{panel.title}</h3>
              <p className="mt-2 text-on-ink-muted">{panel.text}</p>
              <ul className="mt-6 grid gap-3">
                {panel.items.map((item) => (
                  <li key={item.label} className="group flex items-center gap-4">
                    <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-xl bg-on-ink/5 text-gold ring-1 ring-gold/35 transition-colors duration-(--duration-enter) group-hover:bg-gold group-hover:text-ink">
                      <Icon name={item.icon} className="hx-wiggle size-5" />
                    </span>
                    <span className="text-base sm:text-lg">{item.label}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-8">
                <AppLink
                  href={whatsappUrl(`Hola ${SITE.agentFirstName}, ${panel.message}`)}
                  title={`Escribir por WhatsApp para ${panel.cta.toLowerCase()}, en una pestaña nueva`}
                  target="_blank"
                  className={buttonVariants({ variant: "gold", size: "lg", className: "group" })}
                >
                  <Icon name="whatsapp" className="size-5" />
                  {panel.cta}
                  <Icon name="arrow-right" className="hx-nudge-x size-4" />
                </AppLink>
              </p>
            </article>
          ))}
        </div>

        <div data-reveal className="mt-12 text-center">
          <div aria-hidden="true" className="mx-auto mb-8 h-px max-w-3xl bg-gold/60" />
          <p className="text-xl font-extrabold text-gold sm:text-2xl">{VALUATION.experience}</p>
          <p className="mt-5 font-bold text-gold">{coverage.title}</p>
          <p className="mt-3 text-on-ink-muted">{coverage.lead}</p>
          <ul className="mt-3 flex flex-wrap justify-center gap-2.5">
            {coverage.areas.map((area) => (
              <li key={area} className="inline-flex items-center gap-2 rounded-full px-4 py-2 font-semibold ring-1 ring-gold/45">
                <Icon name="pin" className="size-4 text-gold" />
                {area}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-on-ink-muted">{coverage.note}</p>
        </div>
      </div>
    </>
  );
}
