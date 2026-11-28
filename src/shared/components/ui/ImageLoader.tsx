"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Spinner from "@/shared/components/ui/Spinner";
import { cx } from "@/shared/lib/cx";

/**
 * Muestra un spinner detras de la imagen hasta que termina de cargar y luego lo retira (no queda girando
 * oculto). La imagen llega como `children` desde el servidor; aqui solo se escucha su evento `load`.
 */
export default function ImageLoader({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = ref.current?.querySelector("img");
    if (!img) return;
    if (img.complete) {
      setLoaded(true);
      return;
    }
    const done = () => setLoaded(true);
    img.addEventListener("load", done, { once: true });
    img.addEventListener("error", done, { once: true });
    return () => {
      img.removeEventListener("load", done);
      img.removeEventListener("error", done);
    };
  }, []);

  return (
    <div ref={ref} className={cx("relative", className)}>
      {loaded ? null : (
        <span aria-hidden="true" className="absolute inset-0 grid place-items-center text-accent">
          <Spinner className="size-8" />
        </span>
      )}
      {children}
    </div>
  );
}
