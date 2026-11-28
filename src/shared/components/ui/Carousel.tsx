"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Icon from "@/shared/components/ui/Icon";
import { cx } from "@/shared/lib/cx";

type CarouselProps = {
  label: string;
  count: number;
  /** "dots" puntos clicables, "counter" contador "1 / 6", "none" sin indicador. */
  indicator?: "dots" | "counter" | "none";
  className?: string;
  trackClassName?: string;
  /** Posicion del grupo de flechas (anterior / siguiente). */
  controlsClassName?: string;
  /** Posicion del indicador, independiente de las flechas. */
  indicatorClassName?: string;
  /** Un <li> por diapositiva, renderizado en el servidor. */
  children: ReactNode;
};

const arrow =
  "hx-glass-strong grid size-12 place-items-center rounded-full text-ink transition-colors duration-(--duration-enter) hover:bg-ink hover:text-on-ink";

/**
 * Carrusel con scroll-snap nativo. No avanza solo: el usuario controla el ritmo (sin autoplay no hace falta un
 * control de pausa y se evita trabajo en segundo plano). La diapositiva visible se lee con IntersectionObserver.
 */
export default function Carousel({ label, count, indicator = "counter", className, trackClassName, controlsClassName, indicatorClassName, children }: CarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  const goTo = useCallback(
    (target: number) => {
      const track = trackRef.current;
      if (!track) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollTo({ left: (((target % count) + count) % count) * track.clientWidth, behavior: reduced ? "auto" : "smooth" });
    },
    [count],
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const slides = Array.from(track.children);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const position = slides.indexOf(entry.target);
          if (position >= 0) setIndex(position);
        }
      },
      { root: track, threshold: 0.6 },
    );
    slides.forEach((slide) => observer.observe(slide));
    return () => observer.disconnect();
  }, [count]);

  return (
    <div className={cx("relative", className)} role="region" aria-roledescription="carrusel" aria-label={label}>
      <ul ref={trackRef} tabIndex={0} aria-label={`${label}, diapositivas`} className={cx("hx-track flex overflow-x-auto", trackClassName)}>
        {children}
      </ul>

      {indicator === "dots" ? (
        <div role="group" aria-label="Elegir diapositiva" className={cx("hx-glass-strong flex items-center rounded-full px-2", indicatorClassName)}>
          {Array.from({ length: count }, (_, position) => (
            <button
              key={position}
              type="button"
              onClick={() => goTo(position)}
              aria-label={`Diapositiva ${position + 1} de ${count}`}
              aria-current={position === index ? "true" : undefined}
              title={`Mostrar la diapositiva ${position + 1}`}
              className="group grid h-11 w-6 place-items-center"
            >
              <span className={cx("h-2 w-4 rounded-full transition-colors", position === index ? "bg-accent" : "bg-ink/25 group-hover:bg-ink/50")} />
            </button>
          ))}
        </div>
      ) : null}

      {indicator === "counter" && count > 1 ? (
        <p aria-live="polite" className={cx("hx-glass-strong inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm text-ink tabular-nums", indicatorClassName)}>
          <span className="font-bold">{index + 1}</span>
          <span aria-hidden="true" className="text-muted">
            /
          </span>
          <span className="sr-only">de</span>
          <span className="text-muted">{count}</span>
        </p>
      ) : null}

      {/* Con una sola diapositiva no hay nada que recorrer. */}
      <div hidden={count < 2} className={cx("flex items-center gap-2", count < 2 && "hidden!", controlsClassName)}>
        <button type="button" onClick={() => goTo(index - 1)} aria-label="Anterior" title="Mostrar la diapositiva anterior" className={arrow}>
          <Icon name="arrow-left" />
        </button>
        <button type="button" onClick={() => goTo(index + 1)} aria-label="Siguiente" title="Mostrar la diapositiva siguiente" className={arrow}>
          <Icon name="arrow-right" />
        </button>
      </div>
    </div>
  );
}
