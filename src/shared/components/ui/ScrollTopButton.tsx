"use client";

import { useEffect, useState } from "react";
import Icon from "@/shared/components/ui/Icon";
import { cx } from "@/shared/lib/cx";

/**
 * Boton flotante abajo a la izquierda para volver al comienzo. Aparece al bajar 600 px. Oculto queda `invisible`
 * (no recibe foco). El desplazamiento suave lo da `scroll-behavior` de globals.css, que respeta movimiento reducido.
 */
export default function ScrollTopButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setShow(window.scrollY > 600);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <button
      type="button"
      title="Volver al comienzo de la página"
      onClick={() => window.scrollTo({ top: 0 })}
      className={cx(
        "group fixed bottom-4 left-4 z-40 grid size-12 place-items-center rounded-full border border-line/70 bg-surface/90 text-ink shadow-raised backdrop-blur-md sm:bottom-6 sm:left-6",
        "transition-[opacity,translate,visibility,background-color] duration-300 ease-(--ease-standard) hover:bg-ink hover:text-on-ink",
        show ? "visible translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0",
      )}
    >
      <Icon name="arrow-up" className="hx-hop size-5" />
      <span className="sr-only">Subir al inicio</span>
    </button>
  );
}
