"use client";

/* eslint-disable @next/next/no-img-element -- los atributos vienen de imageData (optimizador de Next); <Image> agrega style, incompatible con la CSP. */

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { createPortal } from "react-dom";
import type { GalleryPhoto } from "@/features/properties/components/Gallery";
import Icon from "@/shared/components/ui/Icon";
import ImageLoader from "@/shared/components/ui/ImageLoader";
import { cx } from "@/shared/lib/cx";

type LightboxProps = {
  photos: GalleryPhoto[];
  start: number;
  title: string;
  /** Recibe la ultima foto vista para que la galeria quede en ella. */
  onClose: (index: number) => void;
};

const control =
  "grid size-11 shrink-0 place-items-center rounded-full bg-white/12 text-on-ink backdrop-blur-md transition-colors duration-(--duration-enter) hover:bg-white hover:text-ink sm:size-12";
const SWIPE = 50;

/**
 * Visor a pantalla completa sobre <dialog> nativo (foco contenido y Escape incluidos). Flechas, teclado, deslizar con
 * el dedo, miniaturas y acercamiento al pulsar la foto (despues se recorre desplazando).
 */
export default function Lightbox({ photos, start, title, onClose }: LightboxProps) {
  const count = photos.length;
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const press = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(start);
  const [zoom, setZoom] = useState(false);

  const go = (target: number) => {
    setZoom(false);
    setIndex((target + count) % count);
  };

  useEffect(() => {
    dialog.current?.showModal();
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    const list = strip.current;
    const item = list?.children[index] as HTMLElement | undefined;
    if (list && item) list.scrollTo({ left: item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2 });
  }, [index]);

  // Al acercar, la vista parte en el centro de la foto.
  useEffect(() => {
    const node = stage.current;
    if (node && zoom) node.scrollTo({ left: (node.scrollWidth - node.clientWidth) / 2, top: (node.scrollHeight - node.clientHeight) / 2 });
  }, [zoom]);

  const onKeyDown = (event: KeyboardEvent) => {
    // Con la foto acercada y el foco en ella, las flechas la recorren (scroll nativo) en vez de cambiar de foto.
    if (zoom && event.target === stage.current) return;
    if (event.key === "ArrowLeft") go(index - 1);
    if (event.key === "ArrowRight") go(index + 1);
  };

  // Un toque acerca o aleja; un deslizamiento horizontal (sin acercar) cambia de foto.
  const onPointerUp = (event: PointerEvent) => {
    const from = press.current;
    press.current = null;
    if (!from) return;
    const dx = event.clientX - from.x;
    if (!zoom && Math.abs(dx) > SWIPE) go(index + (dx < 0 ? 1 : -1));
    else if (Math.abs(dx) < 8 && Math.abs(event.clientY - from.y) < 8) setZoom((value) => !value);
  };

  const photo = photos[index];
  if (!photo) return null;
  const neighbours = count > 2 ? [photos[(index + 1) % count], photos[(index - 1 + count) % count]] : [];

  return createPortal(
    <dialog
      ref={dialog}
      aria-label={`Fotos de ${title}`}
      onClose={() => onClose(index)}
      onKeyDown={onKeyDown}
      className="hx-fade m-0 h-dvh max-h-none w-screen max-w-none flex-col bg-ink p-0 text-on-ink [--color-focus:oklch(1_0_0)] open:flex backdrop:bg-ink"
    >
      <div className="flex items-center gap-3 p-3 sm:p-4">
        <p aria-live="polite" className="rounded-full bg-white/12 px-4 py-2 text-sm font-semibold tabular-nums">
          {index + 1} / {count}
        </p>
        <p className="min-w-0 flex-1 truncate font-semibold max-sm:invisible">{title}</p>
        <button type="button" onClick={() => setZoom((value) => !value)} aria-pressed={zoom} aria-label="Acercar la foto" title="Acercar o alejar la foto" className={control}>
          <Icon name={zoom ? "zoom-out" : "zoom-in"} />
        </button>
        <button type="button" onClick={() => dialog.current?.close()} aria-label="Cerrar" title="Cerrar el visor y volver a la ficha" className={control}>
          <Icon name="close" />
        </button>
      </div>

      <div className="relative min-h-0 flex-1">
        <div
          ref={stage}
          // Una zona desplazable debe poder enfocarse para recorrerla con teclado.
          tabIndex={zoom ? 0 : -1}
          role="group"
          aria-label={zoom ? "Foto ampliada, usa las flechas para recorrerla" : "Foto actual"}
          onPointerDown={(event) => {
            press.current = { x: event.clientX, y: event.clientY };
          }}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            press.current = null;
          }}
          className={cx("size-full select-none", zoom ? "cursor-zoom-out touch-auto overflow-auto" : "cursor-zoom-in touch-none overflow-hidden")}
        >
          <ImageLoader key={photo.id} className={cx("hx-pop", zoom ? "w-[240%] sm:w-[180%]" : "size-full")}>
            <img {...photo.full} alt={photo.alt} title={`Pulsa para acercar o alejar: ${title}`} draggable={false} decoding="async" className={cx("relative", zoom ? "h-auto w-full max-w-none" : "size-full object-contain")} />
          </ImageLoader>
        </div>

        {count > 1 ? (
          <>
            <button type="button" onClick={() => go(index - 1)} aria-label="Foto anterior" title="Mostrar la foto anterior" className={cx(control, "absolute top-1/2 left-3 -translate-y-1/2")}>
              <Icon name="arrow-left" />
            </button>
            <button type="button" onClick={() => go(index + 1)} aria-label="Foto siguiente" title="Mostrar la foto siguiente" className={cx(control, "absolute top-1/2 right-3 -translate-y-1/2")}>
              <Icon name="arrow-right" />
            </button>
          </>
        ) : null}
      </div>

      <ul ref={strip} aria-label="Miniaturas del visor" className="relative flex shrink-0 gap-2 overflow-x-auto p-3 [scrollbar-width:none] sm:p-4">
        {photos.map((item, position) => (
          <li key={item.id} className="shrink-0 first:ml-auto last:mr-auto">
            <button
              type="button"
              onClick={() => go(position)}
              aria-label={`Mostrar foto ${position + 1}`}
              aria-current={position === index ? "true" : undefined}
              title={`Saltar a la foto ${position + 1}`}
              className={cx("block h-14 w-20 overflow-hidden rounded-xl transition-opacity sm:h-16 sm:w-24", position === index ? "ring-3 ring-white" : "opacity-45 hover:opacity-100")}
            >
              <img {...item.thumb} alt={`Miniatura de la foto ${position + 1}`} title={`Saltar a la foto ${position + 1}`} loading="lazy" decoding="async" className="size-full object-cover" />
            </button>
          </li>
        ))}
      </ul>

      {/* Precarga de las fotos vecinas. */}
      <div hidden>{neighbours.map((item) => (item ? <img key={item.id} {...item.full} alt={item.alt} title={title} /> : null))}</div>
    </dialog>,
    document.body,
  );
}
