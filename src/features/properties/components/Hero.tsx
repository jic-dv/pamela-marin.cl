import SearchForm from "@/features/properties/components/SearchForm";
import type { SearchFilters } from "@/features/properties/schemas/search-params";
import type { FilterOptions } from "@/features/properties/types";
import { buildSearchQuery } from "@/features/properties/utils/search-query";
import { HERO } from "@/features/site/content";
import AppLink from "@/shared/components/core/AppLink";
import { buttonVariants } from "@/shared/components/core/Button";
import Media from "@/shared/components/core/Media";
import Icon from "@/shared/components/ui/Icon";
import { SITE, whatsappUrl } from "@/shared/constants/site";

type HeroProps = {
  options: FilterOptions;
  total: number;
  filters: SearchFilters;
};

/**
 * Portada: la corredora como protagonista sobre un fondo negro y verde con borde inferior redondeado. En escritorio
 * el titular va a la izquierda y el retrato a la derecha; en movil el retrato abre la pagina. El buscador queda
 * montado sobre el borde inferior. El header flota encima (la portada sube bajo el).
 */
export default function Hero({ options, total, filters }: HeroProps) {
  const stats = [
    { value: total, label: total === 1 ? "propiedad publicada" : "propiedades publicadas" },
    { value: options.cities.length, label: options.cities.length === 1 ? "comuna con oferta" : "comunas con oferta" },
    { value: options.types.length, label: options.types.length === 1 ? "tipo de propiedad" : "tipos de propiedad" },
  ];

  return (
    <section id="inicio" aria-labelledby="hero-title" className="hx-hero relative -mt-[5.5rem] rounded-b-[2.5rem] pt-[5.5rem] md:mb-10 md:rounded-b-[3.5rem]">
      <div className="container-page on-dark grid items-end gap-x-8 overflow-x-clip lg:grid-cols-[1.08fr_0.92fr]">
        <div className="order-2 pt-6 pb-10 text-center lg:order-1 lg:self-center lg:pt-8 lg:pb-16 lg:text-left">
          <h1 id="hero-title" className="hx-rise text-display font-medium">
            {HERO.title} <span className="hx-metal-text">{HERO.highlight}</span>
          </h1>
          <p className="hx-rise mx-auto mt-5 max-w-xl text-lg [--hx-delay:120ms] lg:mx-0">{HERO.intro}</p>

          {/* En el telefono cada boton ocupa todo el ancho, en su propia fila (decision del cliente). */}
          <div className="hx-rise mt-8 flex flex-col gap-3 [--hx-delay:180ms] sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
            <AppLink
              href={whatsappUrl(`Hola ${SITE.agentFirstName}, vi tu sitio y quiero consultar por una propiedad.`)}
              title="Abrir una conversación de WhatsApp con la corredora, en una pestaña nueva"
              target="_blank"
              className={buttonVariants({ variant: "gold", size: "lg", className: "group hx-shine min-h-14" })}
            >
              <Icon name="whatsapp" className="hx-wiggle size-5" />
              {HERO.cta}
            </AppLink>
            <AppLink
              href="/#propiedades"
              title="Ir al listado de propiedades publicadas"
              className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/30 px-7 font-semibold text-on-ink transition-colors duration-(--duration-enter) hover:border-gold hover:bg-white/10"
            >
              Ver propiedades
              <Icon name="arrow-right" className="hx-nudge-x size-4 text-gold" />
            </AppLink>
          </div>

          <dl className="hx-rise mt-9 grid grid-cols-3 items-start [--hx-delay:240ms] sm:flex sm:justify-center lg:justify-start">
            {stats.map((stat, index) => (
              <div key={stat.label} className={`flex flex-col-reverse px-2 sm:px-6 ${index > 0 ? "border-l border-gold/30" : "lg:pl-0"}`}>
                <dt className="text-sm">{stat.label}</dt>
                <dd className="hx-metal-text text-3xl font-semibold tabular-nums">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative order-1 mx-auto w-full max-w-[21rem] pt-4 sm:max-w-[27rem] lg:order-2 lg:max-w-[34.5rem] lg:self-start lg:pt-5">
          {/* Paisaje de Chiloe en arco, desenfocado para que ella destaque (la escala evita bordes blandos); se funde abajo. */}
          <div aria-hidden="true" data-decorative data-backdrop className="hx-backdrop absolute inset-x-[5%] top-[8%] bottom-0 overflow-hidden rounded-t-full lg:top-[7%]">
            <Media src={HERO.backdrop} alt={HERO.backdropAlt} title={HERO.backdropTitle} width={600} height={700} sizes="(min-width: 1024px) 500px, (min-width: 640px) 390px, 306px" priority className="size-full scale-105 object-cover blur-[3px]" />
          </div>
          <span aria-hidden="true" data-decorative className="absolute inset-x-[1%] top-[3%] bottom-[18%] rounded-t-full border border-b-0 border-gold/45" />
          <Media
            src={SITE.portrait}
            alt={SITE.avatarAlt}
            title={SITE.avatarTitle}
            width={615}
            height={639}
            sizes="(min-width: 1024px) 552px, (min-width: 640px) 432px, 336px"
            priority
            className="hx-portrait relative h-auto w-full"
          />
        </div>
      </div>

      {/* Sin animacion de entrada: el vidrio (backdrop-filter) no se anima. z-30: los desplegables pasan por encima. */}
      {/* Desde tablet el buscador queda montado sobre el borde de la portada: mitad oscuro, mitad blanco. */}
      <div className="container-page relative z-30 pb-8 md:-mb-10 md:pb-0 lg:-mt-6">
        <div className="mx-auto w-full max-w-5xl rounded-[2rem] shadow-raised ring-1 ring-gold/50 md:rounded-full">
          <SearchForm key={buildSearchQuery(filters)} options={options} total={total} initial={filters} />
        </div>
      </div>
    </section>
  );
}
