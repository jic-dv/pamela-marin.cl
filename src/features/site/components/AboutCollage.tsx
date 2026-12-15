"use client";

import { useEffect, useRef, useState } from "react";
import Media from "@/shared/components/core/Media";
import Icon from "@/shared/components/ui/Icon";
import { cx } from "@/shared/lib/cx";
import { imageData } from "@/shared/lib/image";

export type CollagePhoto = { src: string; alt: string; title: string };

type AboutCollageProps = {
  /** Las tres fotos con las que carga la pagina. */
  initial: CollagePhoto[];
  /** De donde salen los relevos. */
  pool: CollagePhoto[];
};

const EVERY_MS = 3500;
const SIZE = { width: 640, height: 640, sizes: "(min-width: 1024px) 340px, 50vw" } as const;

const pick = <T,>(items: T[]): T | undefined => items[Math.floor(Math.random() * items.length)];

/** Descarga y decodifica antes de cambiar, para que el relevo no muestre un hueco. */
async function ready(photo: CollagePhoto) {
  const data = imageData(photo.src, SIZE.width, SIZE.height, SIZE.sizes);
  const image = new Image();
  image.sizes = SIZE.sizes;
  image.srcset = data.srcSet ?? "";
  image.src = data.src;
  await image.decode();
}

/**
 * Las tres fotos de "Quienes somos" se relevan de a una, en orden aleatorio, con un destello suave (solo opacidad).
 * Se detiene con el boton de pausa (WCAG 2.2.2), fuera de pantalla y con la pestana oculta; con movimiento reducido
 * no cambia.
 */
export default function AboutCollage({ initial, pool }: AboutCollageProps) {
  const [tiles, setTiles] = useState(() => initial.map((current) => ({ current, previous: null as CollagePhoto | null })));
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [motion, setMotion] = useState(false);
  const first = useRef<HTMLDivElement>(null);
  const shown = useRef(tiles);
  const last = useRef(-1);

  useEffect(() => {
    shown.current = tiles;
  }, [tiles]);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const sync = () => setMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    const observer = new IntersectionObserver(([entry]) => setVisible(Boolean(entry?.isIntersecting)));
    if (first.current) observer.observe(first.current);
    return () => {
      query.removeEventListener("change", sync);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!motion || !visible || paused) return;
    let active = true;
    const timer = window.setInterval(async () => {
      if (document.hidden) return;
      const used = new Set(shown.current.map((tile) => tile.current.src));
      const next = pick(pool.filter((photo) => !used.has(photo.src)));
      const index = pick(shown.current.map((_, i) => i).filter((i) => i !== last.current));
      if (!next || index === undefined) return;
      try {
        await ready(next);
      } catch {
        return;
      }
      if (!active) return;
      last.current = index;
      setTiles((all) => all.map((tile, i) => (i === index ? { current: next, previous: tile.current } : tile)));
    }, EVERY_MS);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [motion, visible, paused, pool]);

  return tiles.map(({ current, previous }, index) => (
    <div key={index} ref={index === 0 ? first : undefined} className={cx("group relative overflow-hidden rounded-[1.75rem] bg-surface", index === 0 ? "col-span-3 row-span-2" : "col-span-2")}>
      {previous ? (
        <div aria-hidden="true" className="absolute inset-0">
          <Media key={previous.src} {...previous} {...SIZE} className="size-full object-cover" />
        </div>
      ) : null}
      <div key={current.src} className={cx("relative size-full", previous && "hx-swap")}>
        <Media {...current} {...SIZE} className="size-full object-cover transition-transform duration-700 ease-(--ease-standard) group-hover:scale-[1.06]" />
      </div>
      {previous ? <span key={`flash-${current.src}`} aria-hidden="true" className="hx-flash pointer-events-none absolute inset-0 bg-white opacity-0" /> : null}
      {index === 0 && motion ? (
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          title={paused ? "Reanudar el cambio de fotos" : "Detener el cambio de fotos"}
          className="absolute bottom-3 left-3 grid size-11 place-items-center rounded-full bg-ink/70 text-on-ink transition-colors hover:bg-ink"
        >
          <Icon name={paused ? "play" : "pause"} className="size-4" />
          <span className="sr-only">{paused ? "Reanudar fotos" : "Pausar fotos"}</span>
        </button>
      ) : null}
    </div>
  ));
}
