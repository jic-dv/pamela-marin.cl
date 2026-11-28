"use client";

/* eslint-disable @next/next/no-img-element -- los atributos vienen de imageData (optimizador de Next); <Image> agrega style, incompatible con la CSP. */

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "@/shared/components/ui/Icon";
import ImageLoader from "@/shared/components/ui/ImageLoader";
import { cx } from "@/shared/lib/cx";
import type { ImageData } from "@/shared/lib/image";

export type GalleryPhoto = { id: string; alt: string; main: ImageData; thumb: ImageData; full: ImageData };

// El visor se descarga al acercar el puntero o abrirlo: no pesa en la carga de la ficha.
const loadLightbox = () => import("@/features/properties/components/Lightbox");
const Lightbox = dynamic(loadLightbox, { ssr: false });

const overlayButton =
  "hx-glass-strong grid size-11 place-items-center rounded-full text-ink transition-colors duration-(--duration-enter) hover:bg-ink hover:text-on-ink sm:size-12";
const stripButton =
  "hidden size-10 shrink-0 place-items-center rounded-full border border-line bg-surface text-ink shadow-soft transition-colors enabled:hover:bg-ink enabled:hover:text-on-ink disabled:opacity-35 sm:grid";

function behavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

/**
 * Galeria estilo portal inmobiliario: foto principal que llena el marco (el visor la muestra completa), deslizable, tira de miniaturas con
 * todas las fotos y sus controles de desplazamiento, y visor ampliado al pulsar la foto.
 */
export default function Gallery({ photos, title }: { photos: GalleryPhoto[]; title: string }) {
  const count = photos.length;
  const track = useRef<HTMLUListElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [viewer, setViewer] = useState<number | null>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  const goTo = useCallback(
    (target: number, instant = false) => {
      const node = track.current;
      if (!node) return;
      const next = (target + count) % count;
      // Entre fotos vecinas se desliza; en saltos largos se va directo para no recorrer todas.
      const jump = instant || Math.abs(next - Math.round(node.scrollLeft / node.clientWidth)) > 1;
      node.scrollTo({ left: next * node.clientWidth, behavior: jump ? "auto" : behavior() });
      setIndex(next);
    },
    [count],
  );

  useEffect(() => {
    const node = track.current;
    if (!node) return;
    const slides = Array.from(node.children);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setIndex(slides.indexOf(entry.target));
        }
      },
      { root: node, threshold: 0.6 },
    );
    slides.forEach((slide) => observer.observe(slide));
    return () => observer.disconnect();
  }, []);

  // La miniatura activa se mantiene centrada desplazando solo la tira, nunca la pagina.
  useEffect(() => {
    const list = strip.current;
    const item = list?.children[index] as HTMLElement | undefined;
    if (!list || !item) return;
    list.scrollTo({ left: item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2, behavior: behavior() });
  }, [index]);

  // Las flechas de la tira se desactivan en los extremos.
  useEffect(() => {
    const list = strip.current;
    if (!list) return;
    const measure = () => setEdges({ start: list.scrollLeft <= 2, end: list.scrollLeft + list.clientWidth >= list.scrollWidth - 2 });
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    list.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", measure);
    };
  }, []);

  const scrollStrip = (direction: 1 | -1) => strip.current?.scrollBy({ left: direction * strip.current.clientWidth * 0.8, behavior: behavior() });

  return (
    <div role="group" aria-roledescription="galería" aria-label="Fotos de la propiedad" className="min-w-0">
      <div className="relative overflow-hidden rounded-[2rem] bg-sunken shadow-raised">
        <ul ref={track} className="hx-track flex overflow-x-auto" onPointerEnter={() => void loadLightbox()}>
          {photos.map((photo, position) => (
            <li key={photo.id} className="aspect-4/3 w-full shrink-0 md:aspect-16/10">
              <button
                type="button"
                tabIndex={position === index ? 0 : -1}
                onClick={() => setViewer(position)}
                onFocus={() => void loadLightbox()}
                aria-label={`Ampliar foto ${position + 1} de ${count}`}
                title="Ver esta foto en grande"
                className="block size-full cursor-zoom-in focus-visible:-outline-offset-4"
              >
                <ImageLoader className="size-full">
                  <img
                    {...photo.main}
                    alt={photo.alt}
                    title="Ver esta foto en grande"
                    loading={position === 0 ? "eager" : "lazy"}
                    fetchPriority={position === 0 ? "high" : "auto"}
                    decoding="async"
                    className="relative size-full object-cover"
                  />
                </ImageLoader>
              </button>
            </li>
          ))}
        </ul>

        {count > 1 ? (
          <>
            <button type="button" onClick={() => goTo(index - 1)} aria-label="Foto anterior" title="Mostrar la foto anterior" className={cx(overlayButton, "absolute top-1/2 left-3 -translate-y-1/2 sm:left-4")}>
              <Icon name="arrow-left" />
            </button>
            <button type="button" onClick={() => goTo(index + 1)} aria-label="Foto siguiente" title="Mostrar la foto siguiente" className={cx(overlayButton, "absolute top-1/2 right-3 -translate-y-1/2 sm:right-4")}>
              <Icon name="arrow-right" />
            </button>
          </>
        ) : null}

        <p aria-live="polite" className="hx-glass-strong pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-ink tabular-nums sm:bottom-4 sm:left-4">
          <Icon name="camera" className="size-4 text-accent" />
          {index + 1} / {count}
        </p>
        <button
          type="button"
          onClick={() => setViewer(index)}
          onPointerEnter={() => void loadLightbox()}
          title="Abrir el visor de fotos a pantalla completa"
          className="group absolute right-3 bottom-3 inline-flex min-h-10 items-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-on-accent shadow-raised transition-colors duration-(--duration-enter) hover:bg-ink sm:right-4 sm:bottom-4"
        >
          <Icon name="expand" className="hx-wiggle size-4" />
          Ampliar
        </button>
      </div>

      {count > 1 ? (
        <div className="mt-3 flex items-center gap-2">
          <button type="button" onClick={() => scrollStrip(-1)} disabled={edges.start} aria-label="Miniaturas anteriores" title="Desplazar las miniaturas hacia atrás" className={stripButton}>
            <Icon name="chevron-left" />
          </button>
          <ul ref={strip} aria-label="Miniaturas" className="relative flex min-w-0 flex-1 snap-x gap-2 overflow-x-auto p-1 [scrollbar-width:none]">
            {photos.map((photo, position) => {
              const active = position === index;
              return (
                <li key={photo.id} className="shrink-0 snap-start">
                  <button
                    type="button"
                    onClick={() => goTo(position)}
                    aria-label={`Mostrar foto ${position + 1}`}
                    aria-current={active ? "true" : undefined}
                    title={`Poner la foto ${position + 1} como imagen principal`}
                    className={cx(
                      "block h-16 w-24 overflow-hidden rounded-2xl bg-sunken transition-[opacity,box-shadow] duration-(--duration-enter) sm:h-20 sm:w-28",
                      active ? "ring-3 ring-accent" : "opacity-65 hover:opacity-100",
                    )}
                  >
                    <img {...photo.thumb} alt={`Miniatura de la foto ${position + 1}`} title={`Poner la foto ${position + 1} como imagen principal`} loading="lazy" decoding="async" className="size-full object-cover" />
                  </button>
                </li>
              );
            })}
          </ul>
          <button type="button" onClick={() => scrollStrip(1)} disabled={edges.end} aria-label="Más miniaturas" title="Desplazar las miniaturas hacia adelante" className={stripButton}>
            <Icon name="chevron-right" />
          </button>
        </div>
      ) : null}

      {viewer !== null ? (
        <Lightbox
          photos={photos}
          start={viewer}
          title={title}
          onClose={(last) => {
            setViewer(null);
            goTo(last, true);
          }}
        />
      ) : null}
    </div>
  );
}
