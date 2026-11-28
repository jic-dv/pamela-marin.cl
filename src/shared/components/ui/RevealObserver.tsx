"use client";

import { useEffect } from "react";

const SELECTOR = "[data-reveal]:not([data-revealed])";

/**
 * Activa la aparicion en cascada de los contenedores `[data-reveal]` (estilos en globals.css). Una sola instancia
 * en el layout. Lo que ya esta en pantalla al iniciar se marca "instant" para que no parpadee; el resto se oculta y
 * se anima una vez al entrar. Un MutationObserver incorpora los contenedores que se montan despues (filtros,
 * navegacion entre paginas). Sin JS o con movimiento reducido el contenido se ve siempre.
 */
export default function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-revealed", "anim");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );

    // Primero todas las lecturas de layout y despues las escrituras: sin forced reflow.
    const viewport = window.innerHeight;
    const initial = [...document.querySelectorAll(SELECTOR)].map((node) => {
      const rect = node.getBoundingClientRect();
      return { node, visible: rect.top < viewport && rect.bottom > 0 };
    });
    for (const { node, visible } of initial) {
      if (visible) node.setAttribute("data-revealed", "instant");
      else io.observe(node);
    }
    root.classList.add("hx-js");

    const mo = new MutationObserver((records) => {
      for (const record of records) {
        for (const added of record.addedNodes) {
          if (!(added instanceof Element)) continue;
          if (added.matches(SELECTOR)) io.observe(added);
          for (const node of added.querySelectorAll(SELECTOR)) io.observe(node);
        }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      root.classList.remove("hx-js");
    };
  }, []);

  return null;
}
