"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import FilterLink from "@/features/properties/components/FilterLink";
import { useListing } from "@/features/properties/components/ListingProvider";
import Icon from "@/shared/components/ui/Icon";
import Spinner from "@/shared/components/ui/Spinner";

type AdvancedFiltersProps = {
  /** Filtros avanzados en uso. */
  active: number;
  total: number;
  /** Misma busqueda sin los filtros avanzados. */
  clearHref: string;
  /** Orden y cambio de vista para la barra fija de pantallas angostas. */
  actions: ReactNode;
  /** Opciones (renderizadas en el servidor). */
  children: ReactNode;
};

const WIDE = "(min-width: 1024px)";

/**
 * Filtros avanzados: en escritorio son la columna lateral; en pantallas angostas, una barra fija (filtros, orden y
 * vista) cuyo boton abre un panel inferior (<dialog>) con las mismas opciones y "Ver N propiedades". Se dibujan en un solo lugar a
 * la vez, asi no se duplican nombres ni controles.
 */
export default function AdvancedFilters({ active, total, clearHref, actions, children }: AdvancedFiltersProps) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const { pending } = useListing();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  // Si la pantalla pasa a ancha con el panel abierto, la columna lateral toma su lugar.
  useEffect(() => {
    const wide = window.matchMedia(WIDE);
    const onChange = () => {
      if (wide.matches) setOpen(false);
    };
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  const clear =
    active > 0 ? (
      <FilterLink keepScroll href={clearHref} title="Quitar todos los filtros avanzados" className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold text-link underline underline-offset-4 hover:bg-sunken">
        Limpiar
      </FilterLink>
    ) : null;
  const badge = active > 0 ? <span className="grid size-6 place-items-center rounded-full bg-accent text-xs text-on-accent tabular-nums">{active}</span> : null;

  return (
    <>
      {/* Se queda bajo el header mientras se recorren los resultados. */}
      <div className="hx-glass-strong sticky top-[5.75rem] z-30 flex items-center gap-1.5 rounded-full p-1 shadow-raised lg:hidden">
        <button
          type="button"
          aria-haspopup="dialog"
          title="Abrir dormitorios, baños, superficie y características"
          onClick={() => setOpen(true)}
          className="group inline-flex min-h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-ink px-3 text-sm font-semibold text-on-ink"
        >
          <Icon name="sliders" className="hx-wiggle size-4 shrink-0 text-gold" />
          <span>
            Filtros<span className="sr-only"> avanzados</span>
          </span>
          {badge}
        </button>
        {actions}
      </div>

      {open ? (
        createPortal(
          <dialog
            ref={dialog}
            aria-labelledby={titleId}
            onClose={() => setOpen(false)}
            // Un clic en el velo (fuera del contenido) cierra.
            onClick={(event) => {
              if (event.target === event.currentTarget) event.currentTarget.close();
            }}
            className="hx-sheet"
          >
            <div className="flex max-h-[88dvh] flex-col">
              <div className="flex items-center justify-between gap-3 px-5 pt-4 pb-2">
                <h2 id={titleId} className="flex items-center gap-2.5 text-lg font-semibold">
                  Filtros avanzados
                  {badge}
                </h2>
                <button type="button" title="Cerrar los filtros avanzados" onClick={() => dialog.current?.close()} className="grid size-11 place-items-center rounded-full bg-sunken">
                  <Icon name="close" className="size-5" />
                  <span className="sr-only">Cerrar</span>
                </button>
              </div>
              <div className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-5">{children}</div>
              <div className="flex items-center gap-2 border-t border-line px-5 py-3">
                {clear}
                <button
                  type="button"
                  title="Cerrar los filtros y ver el listado"
                  onClick={() => {
                    dialog.current?.close();
                    document.getElementById("resultados")?.scrollIntoView();
                  }}
                  className="ml-auto inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-on-accent"
                >
                  {pending ? <Spinner className="size-4" /> : null}
                  Ver {total} {total === 1 ? "propiedad" : "propiedades"}
                </button>
              </div>
            </div>
          </dialog>,
          document.body,
        )
      ) : (
        <aside aria-labelledby={titleId} className="hidden rounded-[1.75rem] border border-line bg-surface px-4 pt-3 shadow-soft lg:block">
          <div className="flex min-h-12 items-center justify-between gap-2 px-1">
            <h3 id={titleId} className="flex items-center gap-2 text-[0.9375rem] font-semibold whitespace-nowrap">
              Filtros avanzados
              {badge}
            </h3>
            {clear}
          </div>
          {children}
        </aside>
      )}
    </>
  );
}
