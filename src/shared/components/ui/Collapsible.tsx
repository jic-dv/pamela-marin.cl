"use client";

import { useId, useState, type ReactNode } from "react";
import Icon from "@/shared/components/ui/Icon";
import { cx } from "@/shared/lib/cx";

type CollapsibleProps = {
  /** Contenido del boton cuando esta plegado (y desplegado, si no hay `openSummary`). */
  summary: ReactNode;
  openSummary?: ReactNode;
  /** Describe la accion con otras palabras que el texto visible. */
  title: string;
  defaultOpen?: boolean;
  className?: string;
  buttonClassName?: string;
  children: ReactNode;
};

/**
 * Seccion plegable con apertura y cierre suaves. Se anima la fila de una grilla (0fr a 1fr), que funciona en todos
 * los navegadores actuales; `<details>` solo se puede animar en algunos. Plegada queda invisible: sin foco y fuera
 * del arbol de accesibilidad.
 */
export default function Collapsible({ summary, openSummary, title, defaultOpen = false, className, buttonClassName, children }: CollapsibleProps) {
  const id = useId();
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={className}>
      <button type="button" aria-expanded={open} aria-controls={id} title={title} onClick={() => setOpen((value) => !value)} className={cx("flex w-full cursor-pointer items-center text-left", buttonClassName)}>
        {open && openSummary ? openSummary : summary}
        <Icon name="chevron-down" className={cx("ml-auto size-4 shrink-0 text-muted transition-[rotate] duration-300 ease-(--ease-standard)", open && "rotate-180")} />
      </button>
      <div
        id={id}
        className={cx(
          "grid transition-[grid-template-rows,visibility,opacity] duration-300 ease-(--ease-standard) motion-reduce:transition-none",
          open ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0",
        )}
      >
        {/* El margen negativo compensado deja ver completo el contorno de foco pese al recorte. */}
        <div className="-mx-1 min-h-0 overflow-hidden">
          <div className="px-1 pt-1">{children}</div>
        </div>
      </div>
    </div>
  );
}
