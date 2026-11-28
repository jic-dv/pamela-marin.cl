"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Margen que deja el desvanecido del borde derecho. */
const FADE = 40;

/**
 * Fila de pildoras que en pantallas angostas se desliza de lado. Si la opcion elegida queda fuera de la vista, la
 * trae desplazando solo la fila, nunca la pagina.
 */
export default function ScrollRow({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    // En el cuadro siguiente: asi la medicion no ocurre en la misma tarea que cambio el contenido.
    const frame = requestAnimationFrame(() => {
      const list = ref.current;
      const active = list?.querySelector('[aria-current="true"]');
      if (!list || !active) return;
      const box = list.getBoundingClientRect();
      const item = active.getBoundingClientRect();
      if (item.left < box.left || item.right > box.right - FADE) list.scrollLeft += item.left - box.left - (box.width - item.width) / 2;
    });
    return () => cancelAnimationFrame(frame);
  }, [children]);

  return (
    <ul ref={ref} className={className}>
      {children}
    </ul>
  );
}
