import { VALUATION } from "@/features/site/content";
import AppLink from "@/shared/components/core/AppLink";
import { buttonVariants } from "@/shared/components/core/Button";
import Section from "@/shared/components/core/Section";
import Icon from "@/shared/components/ui/Icon";
import { SITE, whatsappUrl } from "@/shared/constants/site";

/** Tasacion y topografia: dos paneles con la lista de servicios y, debajo, el profesional a cargo y las provincias que cubre. */
export default function ValuationSection() {
  const { panels, expert, coverage } = VALUATION;
  return (
    <Section id="tasacion" label={VALUATION.label} title={VALUATION.title} intro={VALUATION.intro} tone="sunken">
      <ul data-reveal className="grid gap-5 lg:grid-cols-2">
        {panels.map((panel) => (
          <li key={panel.title} className="group hx-lift flex flex-col rounded-[1.75rem] border border-line bg-surface p-6 shadow-soft sm:p-8">
            <span aria-hidden="true" className="grid size-14 place-items-center rounded-2xl bg-deep text-accent transition-colors duration-(--duration-enter) group-hover:bg-ink group-hover:text-on-ink">
              <Icon name={panel.icon} className="hx-wiggle size-6" />
            </span>
            <h3 className="mt-6 text-xl font-semibold">{panel.title}</h3>
            <p className="mt-2 text-muted">{panel.text}</p>
            <ul className="mt-5 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {panel.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Icon name="check" aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-7">
              <AppLink
                href={whatsappUrl(`Hola ${SITE.agentFirstName}, ${panel.message}`)}
                title={`Escribir por WhatsApp para ${panel.cta.toLowerCase()}, en una pestaña nueva`}
                target="_blank"
                className={buttonVariants({ variant: "primary", size: "lg", className: "group/cta" })}
              >
                {panel.cta}
                <Icon name="arrow-right" className="hx-nudge-x size-4" />
              </AppLink>
            </p>
          </li>
        ))}
      </ul>

      <div data-reveal className="mt-5 grid gap-5 rounded-[1.75rem] border border-line bg-surface p-6 shadow-soft sm:p-8 lg:grid-cols-2 lg:gap-10">
        <div className="flex items-start gap-4">
          <span aria-hidden="true" className="grid size-14 shrink-0 place-items-center rounded-full bg-ink text-gold">
            <Icon name="user" className="size-6" />
          </span>
          <div>
            <p className="text-sm font-medium text-muted">{expert.role}</p>
            <h3 className="text-xl font-semibold">{expert.name}</h3>
            <p className="mt-2 text-muted">{expert.text}</p>
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold">{coverage.title}</h3>
          <p className="mt-2 text-muted">{coverage.text}</p>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {coverage.areas.map((area) => (
              <li key={area} className="inline-flex items-center gap-2 rounded-full border border-line bg-deep px-4 py-2 text-sm font-medium">
                <Icon name="pin" aria-hidden="true" className="size-4 text-accent" />
                {area}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
