"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";
import { cx } from "@/shared/lib/cx";

type DialogProps = {
  open: boolean;
  /** Se llama al cerrarse por cualquier via: Escape, clic en el velo o `close` desde dentro. */
  onClose: () => void;
  /** id del titulo visible del dialogo (nombre accesible). */
  labelledBy: string;
  /** Elemento que recibe el foco al abrir; si falta, el navegador enfoca el primero que encuentre. */
  initialFocus?: RefObject<HTMLElement | null>;
  className?: string;
  /** El contenido solo se monta abierto: nada de lo que trae (imagenes incluidas) se pide antes de tiempo. */
  children: ReactNode;
};

const subscribe = () => () => {};

/**
 * Dialogo modal sobre <dialog> nativo: `showModal()` lo pone en la capa superior del navegador, por encima de todo
 * (encabezado fijo, tarjetas, botones flotantes) sin depender de z-index, con velo, foco atrapado y Escape. Va en
 * <body> para no heredar estilos ni animaciones de donde esta el boton, y al cerrar el navegador devuelve el foco al
 * elemento que lo abrio. Estilo por defecto `hx-dialog`: hoja inferior en el telefono, ventana centrada desde tablet.
 */
export default function Dialog({ open, onClose, labelledBy, initialFocus, className, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  // En el servidor no hay <body>: el portal se monta recien en el navegador.
  const client = useSyncExternalStore(subscribe, () => true, () => false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      initialFocus?.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open, initialFocus]);

  if (!client) return null;
  return createPortal(
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      onClose={onClose}
      // Clic en el velo (fuera de la caja) cierra.
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className={cx("hx-dialog", className)}
    >
      {open ? children : null}
    </dialog>,
    document.body,
  );
}
