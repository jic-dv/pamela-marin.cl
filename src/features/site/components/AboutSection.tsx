import { getAllProperties } from "@/features/properties/services/properties";
import { ABOUT, ABOUT_POINTS } from "@/features/site/content";
import AppLink from "@/shared/components/core/AppLink";
import { buttonVariants } from "@/shared/components/core/Button";
import Media from "@/shared/components/core/Media";
import { SectionLabel } from "@/shared/components/core/Section";
import Icon from "@/shared/components/ui/Icon";
import { SITE, whatsappUrl } from "@/shared/constants/site";

/** Presentacion de la corredora con collage de fotos, su tarjeta y tres razones para trabajar con ella. */
export default async function AboutSection() {
  const all = await getAllProperties();
  // Primero la portada de cada propiedad; con menos de tres, se completa con sus otras fotos.
  const shots = all.flatMap((property) => property.images.map((image, position) => ({ property, image, position })));
  const photos = [...shots.filter((shot) => shot.position === 0), ...shots.filter((shot) => shot.position > 0)].slice(0, 3);

  return (
    <section id="nosotros" aria-labelledby="nosotros-title" className="overflow-hidden bg-sunken py-20 md:py-28">
      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div data-reveal>
            <SectionLabel>{ABOUT.label}</SectionLabel>
            <h2 id="nosotros-title" className="mt-4 max-w-2xl text-title font-semibold">
              {ABOUT.title}
            </h2>
            <p className="mt-5 max-w-2xl text-xl leading-relaxed font-medium">{ABOUT.lead}</p>
            <p className="mt-4 max-w-xl text-lg text-muted">{ABOUT.aside}</p>
            <p className="mt-4 max-w-xl font-semibold text-accent">{ABOUT.note}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <span className="flex items-center gap-3 rounded-full bg-surface py-2 pr-6 pl-2 shadow-soft">
                <span className="relative size-14 shrink-0">
                  <Media src={SITE.avatar} alt={SITE.avatarAlt} title={SITE.avatarTitle} width={112} height={112} sizes="56px" className="size-full rounded-full object-cover" />
                  <span aria-hidden="true" className="absolute right-0 bottom-0 size-3.5 rounded-full border-2 border-surface bg-online" />
                </span>
                <span>
                  <span className="block leading-tight font-semibold">{SITE.agent}</span>
                  <span className="text-sm text-muted">Corredora de propiedades</span>
                </span>
              </span>
              <AppLink
                href={whatsappUrl(`Hola ${SITE.agentFirstName}, quiero conversar sobre una propiedad.`)}
                title="Abrir una conversación de WhatsApp con la corredora, en una pestaña nueva"
                target="_blank"
                className={buttonVariants({ variant: "primary", size: "lg", className: "group" })}
              >
                <Icon name="whatsapp" className="hx-wiggle size-5" />
                {ABOUT.cta}
              </AppLink>
            </div>
          </div>

          <div data-reveal className="relative grid h-[24rem] grid-cols-5 grid-rows-2 gap-3 sm:h-[30rem]">
            {photos.map(({ property, image, position }, index) => {
              return (
                <div key={image.src} className={`group overflow-hidden rounded-[1.75rem] bg-surface ${index === 0 ? "col-span-3 row-span-2" : "col-span-2"}`}>
                  <Media
                    src={image.src}
                    alt={`${property.type.label} en ${property.location.city.label}: foto ${position + 1}`}
                    title={property.title}
                    width={640}
                    height={640}
                    sizes="(min-width: 1024px) 340px, 50vw"
                    className="size-full object-cover transition-transform duration-700 ease-(--ease-standard) group-hover:scale-[1.06]"
                  />
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-20">
          <h3 className="text-2xl font-semibold">{ABOUT.whyTitle}</h3>
          <ul data-reveal className="mt-6 grid gap-4 md:grid-cols-3">
            {ABOUT_POINTS.map((point) => (
              <li key={point.title} className="group relative overflow-hidden rounded-[1.75rem] bg-surface p-6 shadow-soft transition-shadow duration-(--duration-enter) hover:shadow-raised">
                <span aria-hidden="true" className="relative grid size-12 place-items-center rounded-2xl bg-deep text-accent transition-colors duration-(--duration-enter) group-hover:bg-accent group-hover:text-on-accent">
                  <Icon name={point.icon} className="hx-wiggle size-5" />
                </span>
                <h4 className="relative mt-5 text-lg font-semibold">{point.title}</h4>
                <p className="relative mt-1.5 text-muted">{point.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
