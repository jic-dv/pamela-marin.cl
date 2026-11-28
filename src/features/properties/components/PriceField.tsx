"use client";

import { useEffect, useId, useRef, useState } from "react";
import PriceRangeFields, { type PriceDraft } from "@/features/properties/components/PriceRangeFields";
import { normalizeRange, parseAmount, priceRangeLabel, type PriceRange } from "@/features/properties/utils/price-range";
import Icon from "@/shared/components/ui/Icon";
import { cx } from "@/shared/lib/cx";

const PANEL_WIDTH = 336;

/**
 * Segmento "Precio" del buscador: mismo aspecto que los selectores, con un panel para elegir pesos o UF y el rango.
 * Los valores viajan en el formulario en campos ocultos. Escape, "Listo" o un clic fuera lo cierran.
 */
export default function PriceField({ initial }: { initial: PriceRange }) {
  const uid = useId();
  const wrapper = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState({ up: false, alignRight: false });
  const [draft, setDraft] = useState<PriceDraft>({ currency: initial.moneda ?? "clp", min: initial.min ? String(initial.min) : "", max: initial.max ? String(initial.max) : "" });

  const range = normalizeRange(draft.currency, parseAmount(draft.min), parseAmount(draft.max));
  const summary = priceRangeLabel(range) ?? "Cualquiera";

  useEffect(() => {
    if (!open) return;
    // Se cierra con el clic ya completo: en movil el panel empuja el contenido y cerrarlo al presionar moveria
    // "Buscar" antes de que llegue el clic.
    const onOutsideClick = (event: MouseEvent) => {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener("click", onOutsideClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onOutsideClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function toggle() {
    // Lectura de geometria antes de cambiar el DOM: decide si abre hacia arriba o se alinea a la derecha.
    const rect = trigger.current?.getBoundingClientRect();
    if (!open && rect) {
      const below = window.innerHeight - rect.bottom;
      setPlacement({ up: below < 320 && rect.top > below, alignRight: rect.left + PANEL_WIDTH > window.innerWidth - 16 });
    }
    setOpen(!open);
  }

  return (
    <div
      ref={wrapper}
      // Enfocar otro control (Tab) cierra el panel. Un clic en una zona no enfocable del panel mueve el foco a un
      // contenedor que envuelve a este (como <main tabindex=-1>): eso no debe cerrarlo.
      onBlur={(event) => {
        const next = event.relatedTarget as Node | null;
        // Solo en escritorio: en movil lo cierra el clic fuera (ver arriba).
        if (next && window.matchMedia("(min-width: 48rem)").matches && !event.currentTarget.contains(next) && !next.contains(event.currentTarget)) setOpen(false);
      }}
      className={cx(
        "group relative rounded-[1.5rem] border-t border-line px-5 py-3 transition-[background-color,box-shadow] duration-200 ease-(--ease-standard) md:min-w-0 md:flex-1 md:rounded-full md:border-t-0 md:border-l md:py-2",
        "hover:bg-surface hover:shadow-soft has-[button[aria-expanded]:focus-visible]:ring-1 has-[button[aria-expanded]:focus-visible]:ring-ink/40",
        open && "bg-surface shadow-soft",
      )}
    >
      <input type="hidden" name="moneda" value={range.moneda ?? ""} />
      <input type="hidden" name="min" value={range.min ?? ""} />
      <input type="hidden" name="max" value={range.max ?? ""} />
      <label id={`${uid}-label`} htmlFor={`${uid}-trigger`} className="flex items-center gap-1.5 text-xs font-medium whitespace-nowrap text-muted">
        <Icon name="wallet" className="hx-wiggle size-3.5 text-accent" />
        Precio
      </label>
      <button
        ref={trigger}
        id={`${uid}-trigger`}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={`${uid}-panel`}
        aria-labelledby={`${uid}-label ${uid}-value`}
        onClick={toggle}
        className="mt-0.5 flex w-full cursor-pointer items-center justify-between gap-2 text-left text-[0.9375rem] font-semibold text-ink outline-none"
      >
        <span id={`${uid}-value`} className="truncate">
          {summary}
        </span>
        <Icon name="chevron-down" className={cx("size-4 shrink-0 transition-[rotate,translate,color] duration-200", open ? "rotate-180 text-accent" : "text-muted group-hover:translate-y-0.5 group-hover:text-ink")} />
      </button>

      {open ? (
        <div
          id={`${uid}-panel`}
          role="dialog"
          aria-label="Rango de precio"
          className={cx(
            "hx-pop z-50 rounded-[1.5rem] border border-line bg-surface p-4 text-ink max-md:-mx-2 max-md:mt-3 md:absolute md:w-[21rem] md:shadow-raised",
            placement.up ? "md:bottom-full md:mb-3 md:origin-bottom" : "md:top-full md:mt-3 md:origin-top",
            placement.alignRight ? "md:right-0" : "md:left-0",
          )}
        >
          <PriceRangeFields value={draft} onChange={setDraft} presets />
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3">
            <button type="button" onClick={() => setDraft({ ...draft, min: "", max: "" })} title="Quitar el rango de precio" className="min-h-10 rounded-full px-3 text-sm font-semibold text-muted hover:bg-sunken hover:text-ink">
              Limpiar
            </button>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                trigger.current?.focus();
              }}
              title="Cerrar el panel de precio"
              className="min-h-10 rounded-full bg-ink px-5 text-sm font-semibold text-on-ink transition-colors hover:bg-accent"
            >
              Listo
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
