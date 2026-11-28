"use client";

import Link from "next/link";
import { useRef, useState, type PointerEvent } from "react";
import Icon from "@/shared/components/ui/Icon";
import { cx } from "@/shared/lib/cx";
import type { ImageData } from "@/shared/lib/image";

type CardPhotosProps = {
  photos: ImageData[];
  /** Tipo y comuna, para el texto alternativo de cada foto (su `title` es el de la propiedad). */
  label: string;
  title: string;
  href: string;
  /** Deslizar con el dedo cambia de foto. Se apaga dentro de otro carrusel, que necesita ese gesto. */
  swipe?: boolean;
};

/** Distancia horizontal que cuenta como deslizamiento. */
const SWIPE = 40;

const arrow =
  "hx-glass-strong absolute top-1/2 z-20 grid size-11 -translate-y-1/2 place-items-center rounded-full text-ink opacity-0 transition-[opacity,scale] duration-(--duration-enter) group-focus-within:opacity-100 group-hover:opacity-100 hover:scale-110 [@media(hover:none)]:opacity-100";

/**
 * Fotos de una tarjeta: se ve la principal y al pasar el puntero (siempre en pantallas tactiles) aparecen flechas
 * para recorrer las demas. Las otras fotos se piden recien cuando alguien se acerca, de a vecinas. La foto sigue
 * llevando a la ficha: la cubre un enlace fuera del orden de tabulacion (el titulo es el enlace accesible).
 */
export default function CardPhotos({ photos, label, title, href, swipe = true }: CardPhotosProps) {
  const count = photos.length;
  const [index, setIndex] = useState(0);
  const [seen, setSeen] = useState<number[]>([0]);
  const start = useRef<number | null>(null);
  const swiped = useRef(false);

  const wrap = (value: number) => (value + count) % count;
  const reveal = (around: number) =>
    setSeen((current) => {
      const missing = [around, wrap(around + 1), wrap(around - 1)].filter((value) => !current.includes(value));
      return missing.length > 0 ? [...current, ...missing] : current;
    });
  const go = (step: number) => {
    const next = wrap(index + step);
    setIndex(next);
    reveal(next);
  };

  const onPointerDown = (event: PointerEvent) => {
    swiped.current = false;
    start.current = swipe && count > 1 && event.pointerType !== "mouse" ? event.clientX : null;
  };
  const onPointerUp = (event: PointerEvent) => {
    if (start.current === null) return;
    const distance = event.clientX - start.current;
    start.current = null;
    if (Math.abs(distance) < SWIPE) return;
    swiped.current = true;
    go(distance < 0 ? 1 : -1);
  };

  return (
    <div className="absolute inset-0" onPointerEnter={() => reveal(index)} onFocus={() => reveal(index)}>
      {/* El desplazamiento se aplica solo en el cliente: el HTML del servidor no lleva atributos style. */}
      <ul className="flex size-full transition-[translate] duration-300 ease-(--ease-standard) motion-reduce:transition-none" style={index ? { translate: `${-index * 100}% 0` } : undefined}>
        {photos.map((photo, position) => (
          <li key={position} aria-hidden={position === index ? undefined : true} className="size-full shrink-0 overflow-hidden">
            {seen.includes(position) ? (
              // eslint-disable-next-line @next/next/no-img-element -- atributos ya optimizados en el servidor (imageData)
              <img
                src={photo.src}
                srcSet={photo.srcSet}
                width={photo.width}
                height={photo.height}
                alt={position === 0 ? `${label}: foto principal` : `${label}: foto ${position + 1} de ${count}`}
                title={title}
                loading={position === 0 ? "lazy" : "eager"}
                decoding="async"
                className="size-full object-cover transition-transform duration-700 ease-(--ease-standard) group-hover:scale-[1.06]"
              />
            ) : null}
          </li>
        ))}
      </ul>

      <Link
        href={href}
        prefetch={false}
        tabIndex={-1}
        aria-hidden="true"
        draggable={false}
        title={`Ver ficha completa, fotos y mapa: ${title}`}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onClick={(event) => {
          // Deslizar no abre la ficha.
          if (swiped.current) event.preventDefault();
        }}
        className={cx("absolute inset-0 z-[11]", swipe && "touch-pan-y")}
      />

      {count > 1 ? (
        <>
          <button type="button" title={`Ver la foto anterior de: ${title}`} onClick={() => go(-1)} className={cx(arrow, "left-2")}>
            <Icon name="chevron-left" className="size-5" />
            <span className="sr-only">Foto anterior</span>
          </button>
          <button type="button" title={`Ver la foto siguiente de: ${title}`} onClick={() => go(1)} className={cx(arrow, "right-2")}>
            <Icon name="chevron-right" className="size-5" />
            <span className="sr-only">Foto siguiente</span>
          </button>
          <span className="pointer-events-none absolute bottom-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-xs font-semibold text-white tabular-nums">
            <Icon name="camera" className="size-3.5" />
            <span aria-live="polite">
              <span className="sr-only">Foto </span>
              {index + 1} / {count}
            </span>
          </span>
        </>
      ) : null}
    </div>
  );
}
