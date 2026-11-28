"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import NavLinks from "@/features/site/components/NavLinks";
import { cx } from "@/shared/lib/cx";

const bar = "absolute top-[7px] left-0 h-0.5 rounded-full bg-current transition-[translate,rotate,scale,opacity] duration-300 ease-(--ease-standard)";

/**
 * Menu movil a pantalla completa bajo el header, en la paleta negro y dorado. El boton cambia de tres lineas a una
 * cruz. `children` es la tarjeta de la corredora (renderizada en el servidor), al pie. Mientras esta abierto la
 * pagina no se desplaza y el resto queda inerte; Escape, elegir un enlace o pasar a escritorio lo cierran.
 */
export default function MobileMenu({ children }: { children?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 48rem)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);

    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    // Todo lo que queda detras (contenido, pie y botones flotantes) sale del recorrido de teclado y lectores.
    const behind = [...document.body.children].filter((node) => node.tagName !== "HEADER" && !node.hasAttribute("inert"));
    behind.forEach((node) => node.setAttribute("inert", ""));

    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      root.style.overflow = previous;
      behind.forEach((node) => node.removeAttribute("inert"));
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls="menu-movil"
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        title="Mostrar u ocultar la navegación del sitio"
        onClick={() => setOpen((value) => !value)}
        className={cx(
          "grid size-12 place-items-center rounded-full border transition-colors duration-(--duration-enter)",
          open ? "hx-metal border-transparent text-ink" : "border-gold/45 bg-white/[0.05] text-gold hover:border-gold hover:bg-white/10",
        )}
      >
        <span aria-hidden="true" className="relative block h-4 w-5">
          <span className={cx(bar, "w-5", open ? "rotate-45" : "-translate-y-[7px]")} />
          <span className={cx(bar, "w-5 origin-right", open ? "scale-x-0 opacity-0" : "scale-x-65")} />
          <span className={cx(bar, "w-5", open ? "-rotate-45" : "translate-y-[7px]")} />
        </span>
      </button>

      <nav
        id="menu-movil"
        aria-label="Secciones del sitio"
        hidden={!open}
        className="hx-fade hx-menu-scroll fixed inset-x-0 top-[5.5rem] bottom-0 overflow-y-auto overscroll-contain bg-linear-to-b from-ink via-forest-deep to-forest text-on-ink"
      >
        <div className="mx-auto flex min-h-full max-w-md flex-col gap-6 px-4 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <NavLinks variant="list" onNavigate={() => setOpen(false)} />
          <div className="mt-auto">{children}</div>
        </div>
      </nav>
    </div>
  );
}
