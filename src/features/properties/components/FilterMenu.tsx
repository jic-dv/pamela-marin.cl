"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useListing } from "@/features/properties/components/ListingProvider";
import Icon, { type IconName } from "@/shared/components/ui/Icon";
import { cx } from "@/shared/lib/cx";

type FilterMenuProps = {
  label: string;
  /** Texto del tooltip, si "Filtrar el listado por ..." no describe el boton. */
  title?: string;
  /** Valor elegido, visible en el boton. */
  value: string;
  icon: IconName;
  /** Resalta el boton cuando el filtro esta en uso. */
  active?: boolean;
  /** Si viene, el boton es un circulo con este icono (el nombre y el valor quedan para lectores de pantalla). */
  compactIcon?: ReactNode;
  /** Borde del boton con el que se alinea el panel en pantallas anchas. */
  align?: "start" | "end";
  panelClassName?: string;
  /** Opciones (renderizadas en el servidor). */
  children: ReactNode;
};

/**
 * Boton de filtro con panel desplegable: en movil el panel ocupa el ancho de la fila; desde tablet cuelga de su boton.
 * Se queda abierto mientras busca (asi se ve el spinner de la opcion) y se cierra al terminar, con Escape, al hacer
 * clic fuera o al salir con el teclado.
 */
export default function FilterMenu({ label, title, value, icon, active = false, compactIcon, align = "start", panelClassName, children }: FilterMenuProps) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const wasPending = useRef(false);
  const { pending } = useListing();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (wasPending.current && !pending) {
      // El foco no debe quedar en una opcion que se oculta.
      if (root.current?.contains(document.activeElement)) button.current?.focus({ preventScroll: true });
      setOpen(false);
    }
    wasPending.current = pending;
  }, [pending]);

  useEffect(() => {
    if (!open) return;
    const onClick = (event: MouseEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={root}
      onBlur={(event) => {
        const next = event.relatedTarget;
        // Un ancestro con foco (clic en una zona vacia) no cuenta como salir del filtro.
        if (next && !event.currentTarget.contains(next) && !next.contains(event.currentTarget)) setOpen(false);
      }}
      // El compacto no se posiciona: su panel ocupa el ancho de la barra que lo contiene.
      className={compactIcon ? "shrink-0" : "min-w-0 sm:relative"}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        title={title ?? `Filtrar el listado por ${label.toLowerCase()}`}
        onClick={() => setOpen((current) => !current)}
        className={
          compactIcon
            ? cx("grid size-11 place-items-center rounded-full transition-colors duration-(--duration-enter)", active || open ? "bg-accent text-on-accent" : "bg-sunken text-ink")
            : cx(
                "group flex min-h-11 w-full items-center gap-1.5 rounded-full border py-1 pr-2.5 pl-3.5 text-left sm:gap-2.5 transition-[background-color,border-color,box-shadow] duration-(--duration-enter) sm:w-auto sm:pr-4 sm:pl-1.5 lg:min-h-12 lg:max-xl:pl-3.5",
                active || open ? "border-accent bg-surface shadow-soft" : "border-line bg-sunken hover:border-accent/50 hover:bg-surface",
              )
        }
      >
        {compactIcon ? (
          <>
            {compactIcon}
            <span className="sr-only">
              {label} {value}
            </span>
          </>
        ) : (
          <>
            <span aria-hidden="true" className={cx("hidden size-9 shrink-0 place-items-center rounded-full sm:grid lg:max-xl:hidden", active ? "bg-accent text-on-accent" : "bg-surface text-accent shadow-soft")}>
              <Icon name={icon} className="hx-wiggle size-4" />
            </span>
            <span className="flex min-w-0 flex-1 flex-col leading-tight">
              <span className="text-xs text-muted">{label}</span>
              <span className="max-w-48 truncate text-sm font-semibold">{value}</span>
            </span>
            <Icon name="chevron-down" className={cx("size-4 shrink-0 text-muted transition-[rotate] duration-200", open && "rotate-180")} />
          </>
        )}
      </button>

      <div
        id={id}
        role="group"
        aria-label={`Opciones de ${label.toLowerCase()}`}
        hidden={!open}
        className={cx(
          "hx-pop absolute inset-x-0 z-40 mt-2 rounded-[1.5rem] border border-line bg-surface p-2 shadow-raised sm:top-full sm:w-72",
          align === "end" ? "sm:right-0 sm:left-auto sm:origin-top-right" : "sm:right-auto sm:left-0 sm:origin-top-left",
          compactIcon && "top-full",
          panelClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}
