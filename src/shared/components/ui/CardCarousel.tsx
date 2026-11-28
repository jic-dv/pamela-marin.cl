"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Icon from "@/shared/components/ui/Icon";
import { cx } from "@/shared/lib/cx";

type CardCarouselProps = {
  label: string;
  count: number;
  /** Titulo de la seccion (servidor). Las flechas se alinean a su derecha. */
  header: ReactNode;
  /** Un <li> por tarjeta, renderizado en el servidor. */
  children: ReactNode;
};

const arrow =
  "grid size-12 place-items-center rounded-full border border-line bg-surface text-ink shadow-soft transition-[background-color,color,opacity,translate] duration-(--duration-enter) " +
  "enabled:hover:-translate-y-0.5 enabled:hover:bg-ink enabled:hover:text-on-ink disabled:cursor-not-allowed disabled:opacity-40";

/**
 * Carrusel de varias tarjetas por vista con scroll-snap nativo: se desliza con el dedo, la rueda, el teclado
 * (la pista recibe foco) o las flechas, que avanzan una "pagina" y se desactivan en los extremos. En movil asoma la
 * tarjeta siguiente para invitar a deslizar. La barra de progreso se mueve con transform (sin atributo style en el
 * HTML del servidor) y el texto "1 a 3 de 8" se anuncia a lectores de pantalla.
 */
export default function CardCarousel({ label, count, header, children }: CardCarouselProps) {
  const track = useRef<HTMLUListElement>(null);
  const thumb = useRef<HTMLSpanElement>(null);
  const [state, setState] = useState({ first: 0, visible: 1, atStart: true, atEnd: count <= 1 });

  const measure = useCallback(() => {
    const node = track.current;
    const item = node?.firstElementChild as HTMLElement | null;
    if (!node || !item) return;
    const gap = parseFloat(getComputedStyle(node).columnGap) || 0;
    const step = item.offsetWidth + gap;
    const { scrollLeft, clientWidth, scrollWidth } = node;
    const visible = Math.max(1, Math.min(count, Math.round((clientWidth + gap) / step)));
    const first = Math.min(count - visible, Math.round(scrollLeft / step));
    setState({ first, visible, atStart: scrollLeft <= 2, atEnd: scrollLeft + clientWidth >= scrollWidth - 2 });
    thumb.current?.style.setProperty("transform", `translateX(${(scrollLeft / scrollWidth) * 100}%) scaleX(${clientWidth / scrollWidth})`);
  }, [count]);

  useEffect(() => {
    const node = track.current;
    if (!node) return;
    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        measure();
      });
    };
    schedule();
    node.addEventListener("scroll", schedule, { passive: true });
    const resize = new ResizeObserver(schedule);
    resize.observe(node);
    return () => {
      node.removeEventListener("scroll", schedule);
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [measure]);

  const page = (direction: 1 | -1) => {
    const node = track.current;
    if (!node) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    node.scrollBy({ left: direction * node.clientWidth * 0.9, behavior: reduced ? "auto" : "smooth" });
  };

  const last = Math.min(count, state.first + state.visible);
  // Si todas las tarjetas caben no hay nada que recorrer: sin flechas ni barra de avance.
  const still = state.atStart && state.atEnd;

  return (
    <div role="group" aria-roledescription="carrusel" aria-label={label}>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div className="min-w-0">{header}</div>
        <div className={cx("flex items-center gap-2", still && "hidden")}>
          <button type="button" onClick={() => page(-1)} disabled={state.atStart} aria-label="Anteriores" title="Ver las propiedades anteriores" className={cx(arrow, "group")}>
            <Icon name="arrow-left" className="size-5" />
          </button>
          <button type="button" onClick={() => page(1)} disabled={state.atEnd} aria-label="Siguientes" title="Ver más propiedades relacionadas" className={cx(arrow, "group")}>
            <Icon name="arrow-right" className="hx-nudge-x size-5" />
          </button>
        </div>
      </div>

      <ul
        ref={track}
        tabIndex={0}
        aria-label={`${label}, lista desplazable`}
        className="-mx-4 mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain [scrollbar-width:none] scroll-px-4 px-4 pt-1 pb-6 sm:-mx-6 sm:scroll-px-6 sm:px-6 [&>li]:w-[82%] [&>li]:shrink-0 [&>li]:snap-start sm:[&>li]:w-[calc((100%-1.25rem)/2)] lg:[&>li]:w-[calc((100%-2.5rem)/3)]"
      >
        {children}
      </ul>

      <div className={cx("mt-2 flex items-center gap-4", still && "hidden")}>
        <span aria-hidden="true" className="relative h-1 flex-1 overflow-hidden rounded-full bg-line">
          <span ref={thumb} className="absolute inset-0 origin-left rounded-full bg-ink transition-transform duration-200 ease-(--ease-standard)" />
        </span>
        <p aria-live="polite" className="text-sm text-muted tabular-nums">
          <span className="font-semibold text-ink">
            {state.first + 1}
            {last > state.first + 1 ? ` a ${last}` : ""}
          </span>{" "}
          de {count}
        </p>
      </div>
    </div>
  );
}
