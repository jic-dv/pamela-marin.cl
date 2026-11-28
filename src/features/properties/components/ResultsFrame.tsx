"use client";

import type { ReactNode } from "react";
import { useListing } from "@/features/properties/components/ListingProvider";
import Spinner from "@/shared/components/ui/Spinner";
import { cx } from "@/shared/lib/cx";

/**
 * Envuelve los resultados (mapa y tarjetas): mientras busca los atenua y muestra "Buscando propiedades" (anunciado a
 * lectores de pantalla). El panel de filtros y el paginado quedan fuera para que se vea el spinner del control pulsado.
 */
export default function ResultsFrame({ dim, children }: { dim: boolean; children: ReactNode }) {
  const { pending } = useListing();

  return (
    <div aria-busy={pending} className="relative">
      <div className={cx("transition-opacity duration-200 ease-(--ease-standard)", pending && dim && "pointer-events-none opacity-40")}>{children}</div>
      <div role="status" aria-live="polite" className="pointer-events-none absolute inset-x-0 top-40 z-10 flex justify-center">
        {pending ? (
          <span className="hx-pop hx-glass-strong inline-flex items-center gap-3 rounded-full px-5 py-3 text-sm font-semibold text-ink shadow-raised">
            <Spinner className="size-4 text-accent" />
            Buscando propiedades
          </span>
        ) : null}
      </div>
    </div>
  );
}
