import RegularizationArt from "@/features/site/components/RegularizationArt";
import { STAFF } from "@/features/site/content";
import AppLink from "@/shared/components/core/AppLink";
import { buttonVariants } from "@/shared/components/core/Button";
import Icon from "@/shared/components/ui/Icon";
import { SITE, whatsappUrl } from "@/shared/constants/site";

/**
 * Staff: regularizacion de propiedades con arquitecta (afiche de la corredora), con el mismo formato que Tasacion y
 * topografia: ilustracion arriba, titulo dorado, dos columnas con iconos y cierre en dorado. Es el contenido de una
 * pestana de `TeamSection`, que pone el fondo y el ancho.
 */
export default function StaffSection() {
  return (
    <>
      <div data-reveal className="hx-survey-art mx-auto h-44 max-w-[90rem] sm:h-72 lg:h-[24rem]">
        <RegularizationArt label={STAFF.illustration} />
      </div>

      <div className="container-page pb-14 lg:pb-20">
        <header data-reveal className="mx-auto -mt-4 max-w-3xl text-center">
          <div aria-hidden="true" className="mx-auto mb-6 h-px max-w-xl bg-gold/60" />
          <h2 id="staff-title" className="hx-metal-text text-[2.25rem] leading-[1.05] font-extrabold tracking-wide uppercase sm:text-5xl lg:text-6xl">
            {STAFF.title}
          </h2>
          <p className="mt-3 text-lg tracking-wide sm:text-xl">{STAFF.place}</p>
        </header>

        <div data-reveal className="mt-10 grid gap-10 md:grid-cols-2 md:gap-0 md:divide-x md:divide-gold/50">
          {STAFF.groups.map((group) => (
            <article key={group.title} className="flex flex-col md:px-8 lg:px-12 md:first:pl-0 md:last:pr-0">
              <h3 className="text-sm font-extrabold tracking-[0.14em] text-gold uppercase sm:text-base">{group.title}</h3>
              <ul aria-label={group.title} className="mt-6 grid gap-3">
                {group.items.map((item) => (
                  <li key={item.name} className="group flex items-center gap-4">
                    <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-xl bg-on-ink/5 text-gold ring-1 ring-gold/35 transition-colors duration-(--duration-enter) group-hover:bg-gold group-hover:text-ink">
                      <Icon name={item.icon} className="hx-wiggle size-5" />
                    </span>
                    <span className="text-base sm:text-lg">{item.name}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div data-reveal className="mt-12 text-center">
          <div aria-hidden="true" className="mx-auto mb-8 h-px max-w-3xl bg-gold/60" />
          <p className="text-xl font-extrabold text-gold sm:text-2xl">{STAFF.closing}</p>
          <p className="mt-8">
            <AppLink
              href={whatsappUrl(`Hola ${SITE.agentFirstName}, ${STAFF.message}`)}
              title="Escribir por WhatsApp sobre regularización, en una pestaña nueva"
              target="_blank"
              // En el telefono el texto puede partir en dos lineas: a 320 px no cabe en una.
              className={buttonVariants({ variant: "gold", size: "lg", className: "group hx-shine min-h-14 max-sm:px-4 max-sm:py-3 max-sm:text-center max-sm:leading-snug max-sm:whitespace-normal" })}
            >
              <Icon name="whatsapp" className="hx-wiggle size-5 shrink-0" />
              {STAFF.cta}
            </AppLink>
          </p>
        </div>
      </div>
    </>
  );
}
