import DroneArt from "@/features/site/components/DroneArt";
import { DRONE } from "@/features/site/content";
import Section from "@/shared/components/core/Section";
import Icon from "@/shared/components/ui/Icon";

/** Anuncio del servicio de drone, centrado sobre el fondo blanco: titulo, ilustracion animada y alcance. Sin boton (decision del cliente). */
export default function DroneSection() {
  return (
    <Section id="drone" label={DRONE.label} title={DRONE.title} intro={DRONE.intro} align="center" className="pt-0 md:pt-0">
      <div data-reveal className="mx-auto flex max-w-2xl flex-col items-center gap-6">
        {/* El grupo repite el giro de las helices al pasar el puntero sobre la ilustracion. */}
        <div className="w-full">
          <div className="group overflow-hidden rounded-[2rem] bg-linear-to-b from-ink to-forest-deep shadow-raised">
            <DroneArt label={DRONE.illustration} />
          </div>
        </div>
        <ul aria-label={DRONE.benefitsLabel} className="flex flex-wrap justify-center gap-2">
          {DRONE.benefits.map((benefit) => (
            <li key={benefit} className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold">
              <Icon name="check" className="size-4 text-accent" />
              {benefit}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
