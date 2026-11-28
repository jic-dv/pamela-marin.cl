"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Icon from "@/shared/components/ui/Icon";
import { cx } from "@/shared/lib/cx";

const COPIED = "Enlace copiado al portapapeles";
const FAILED = "No pudimos copiar el enlace. Cópialo desde la barra de direcciones.";
/** Tiempo que el aviso queda a la vista. */
const TOAST_MS = 4000;

/**
 * Copia la direccion de la ficha (sin parametros ni anclas) y lo confirma con un aviso flotante. El texto se anuncia
 * desde una region `status` siempre montada; el aviso visible va en <body> para no depender de contenedores animados.
 */
export default function ShareButton({ className }: { className?: string }) {
  const [message, setMessage] = useState("");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const share = async () => {
    let result = COPIED;
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${window.location.pathname}`);
    } catch {
      // Sin permiso o sin portapapeles (contexto no seguro): se explica como hacerlo a mano.
      result = FAILED;
    }
    window.clearTimeout(timer.current);
    setMessage(result);
    timer.current = window.setTimeout(() => setMessage(""), TOAST_MS);
  };

  return (
    <div className={className}>
      <button
        type="button"
        onClick={share}
        title="Copiar el enlace de esta propiedad para enviarlo"
        className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line bg-surface px-5 text-[0.9375rem] font-semibold text-ink shadow-soft transition-colors duration-(--duration-enter) hover:bg-ink hover:text-on-ink"
      >
        <Icon name="share" className="hx-wiggle size-4" />
        Compartir
      </button>
      <p role="status" className="sr-only">
        {message}
      </p>
      {message
        ? createPortal(
            // Sobre los botones flotantes y centrado abajo; no recibe foco ni tapa los clics.
            <div aria-hidden="true" data-toast className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4">
              <p className="hx-pop flex items-center gap-3 rounded-full border border-gold/50 bg-ink py-3 pr-6 pl-3 text-sm font-semibold text-on-ink shadow-raised">
                <span className={cx("grid size-8 shrink-0 place-items-center rounded-full", message === COPIED ? "bg-gold text-ink" : "bg-white/15")}>
                  <Icon name={message === COPIED ? "check" : "close"} className="size-4" />
                </span>
                {message}
              </p>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
