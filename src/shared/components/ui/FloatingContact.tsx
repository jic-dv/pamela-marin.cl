"use client";

import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import Icon from "@/shared/components/ui/Icon";
import { cx } from "@/shared/lib/cx";

type FloatingContactProps = {
  /** Foto o ilustracion de la persona (renderizada en el servidor). */
  avatar: ReactNode;
  /** Contenido del panel: enlaces de contacto (renderizados en el servidor). */
  children: ReactNode;
};

/**
 * Boton flotante circular abajo a la derecha (decision del cliente: poco invasivo, sin texto visible) con el rostro
 * de la corredora y un punto verde de disponibilidad. Abre un
 * panel con los medios de contacto. El panel queda montado y entra o sale con opacidad y desplazamiento; cerrado
 * es `invisible` (sin foco). Escape o un clic fuera lo cierran y el foco vuelve al boton.
 */
export default function FloatingContact({ avatar, children }: FloatingContactProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // La portada y la ficha ya muestran el contacto arriba: ahi el boton aparece recien al bajar.
  const delayed = pathname === "/" || pathname.startsWith("/propiedades/");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!delayed) return;
    const update = () => setScrolled(window.scrollY > 500);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [delayed]);
  const hidden = delayed && !scrolled && !open;
  const panelId = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className={cx(
        "pointer-events-none fixed right-4 bottom-4 z-40 flex flex-col items-end transition-[opacity,translate,visibility] duration-300 ease-(--ease-standard) sm:right-6 sm:bottom-6",
        hidden && "invisible translate-y-3 opacity-0",
      )}
    >
      <div
        id={panelId}
        onClick={(event) => {
          if ((event.target as Element).closest("a")) setOpen(false);
        }}
        className={cx(
          "pointer-events-auto mb-3 w-[min(22rem,calc(100vw-2rem))] origin-bottom-right rounded-[1.75rem] border border-line/70 bg-surface p-3 shadow-raised",
          "transition-[opacity,translate,scale,visibility] duration-250 ease-(--ease-standard)",
          open ? "visible translate-y-0 scale-100 opacity-100" : "invisible translate-y-3 scale-95 opacity-0",
        )}
      >
        {children}
      </div>

      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        title="Ver las formas de contacto con la corredora"
        onClick={() => setOpen((value) => !value)}
        className="group pointer-events-auto grid place-items-center rounded-full border border-gold/50 bg-ink p-1 text-on-ink shadow-raised transition-transform duration-(--duration-enter) ease-(--ease-standard) hover:-translate-y-0.5"
      >
        <span className="relative size-11 shrink-0">
          {/* Oculta a lectores de pantalla: el nombre del boton es "¿Conversamos?", no el texto de la foto. */}
          <span aria-hidden="true" className="block size-full overflow-hidden rounded-full bg-surface ring-2 ring-gold/60">{avatar}</span>
          {/* Con el panel abierto el rostro muestra la cruz para cerrar. */}
          <span aria-hidden="true" className={cx("absolute inset-0 grid place-items-center rounded-full bg-ink/75 text-gold transition-opacity duration-(--duration-enter)", open ? "opacity-100" : "opacity-0")}>
            <Icon name="close" className="size-5" />
          </span>
          {/* Punto verde de disponibilidad; el halo se apaga con movimiento reducido. */}
          <span aria-hidden="true" className="absolute right-0 bottom-0 grid size-3.5 place-items-center">
            <span className="absolute inset-0 rounded-full bg-online opacity-60 motion-safe:animate-ping" />
            <span className="relative size-3.5 rounded-full border-2 border-ink bg-online" />
          </span>
        </span>
        <span className="sr-only">¿Conversamos?</span>
      </button>
    </div>
  );
}
