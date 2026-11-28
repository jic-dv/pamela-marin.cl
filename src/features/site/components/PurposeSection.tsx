import { PURPOSE } from "@/features/site/content";
import Icon, { type IconName } from "@/shared/components/ui/Icon";

const statements: { icon: IconName; title: string; text: string }[] = [
  { icon: "target", ...PURPOSE.mission },
  { icon: "eye", ...PURPOSE.vision },
];

/**
 * Mision y vision: banda sobria entre "Nosotros" y "Servicios". Dos declaraciones en tipografia grande separadas
 * por un filete, y los valores en pildoras. Sin tarjetas ni fondos: la importancia la da el texto.
 */
export default function PurposeSection() {
  return (
    <section id="proposito" aria-labelledby="proposito-title" className="border-b border-line py-20 md:py-24">
      <div className="container-page">
        <h2 id="proposito-title" className="flex justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sunken px-3.5 py-1.5 text-sm font-medium text-muted">
            <Icon name="corner-down-right" className="size-3.5" />
            {PURPOSE.label}
          </span>
        </h2>

        <div data-reveal className="mt-12 grid gap-12 md:grid-cols-2 md:gap-0">
          {statements.map((item, index) => (
            <article key={item.title} className={index === 1 ? "md:border-l md:border-line md:pl-14" : "md:pr-14"}>
              <h3 className="group flex items-center gap-3 text-sm font-semibold tracking-[0.18em] text-accent uppercase">
                <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-deep text-accent transition-transform duration-500 ease-(--ease-standard) hover:rotate-12">
                  <Icon name={item.icon} className="size-5" />
                </span>
                {item.title}
              </h3>
              <p className="mt-5 text-2xl leading-snug font-medium tracking-tight text-balance md:text-[1.75rem]">{item.text}</p>
            </article>
          ))}
        </div>

        <ul data-reveal aria-label={PURPOSE.valuesLabel} className="mt-14 flex flex-wrap justify-center gap-2">
          {PURPOSE.values.map((value) => (
            <li key={value} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              {value}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
