"use client";

import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, useTransition, type ReactNode } from "react";

type ListingContextValue = {
  /** true mientras el servidor resuelve la nueva busqueda. */
  pending: boolean;
  /** Que control inicio la busqueda en curso (id del enlace o "search" para el formulario). */
  origin: string | null;
  /** `replace` y `scroll: false` para buscar mientras se escribe sin mover la pagina ni llenar el historial. */
  navigate: (href: string, origin: string, options?: { replace?: boolean; scroll?: boolean }) => void;
};

const ListingContext = createContext<ListingContextValue | null>(null);

/**
 * Estado compartido de "buscando": el formulario del hero, las pestañas, los enlaces de orden/vista/paginado
 * y el listado lo leen para mostrar spinner en el control pulsado e indicador sobre la lista.
 * La navegacion sigue siendo por URL (router), asi que cada busqueda es compartible y vuelve atras.
 */
export function ListingProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [origin, setOrigin] = useState<string | null>(null);
  const scrolls = useRef(true);

  // Next 16 repite el ancla ("#propiedades#propiedades") al volver a la direccion con la que se cargo la pagina:
  // se deja una sola y se lleva a la vista la seccion, que con el ancla repetida no se encuentra.
  useEffect(() => {
    if (pending) return;
    const [, anchor, ...repeated] = window.location.hash.split("#");
    if (!anchor || repeated.length === 0) return;
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}#${anchor}`);
    if (scrolls.current) document.getElementById(anchor)?.scrollIntoView();
  }, [pending]);

  const navigate = useCallback(
    (href: string, from: string, options: { replace?: boolean; scroll?: boolean } = {}) => {
      setOrigin(from);
      scrolls.current = options.scroll !== false;
      startTransition(() => {
        if (options.replace) router.replace(href, { scroll: options.scroll });
        else router.push(href, { scroll: options.scroll });
      });
    },
    [router],
  );

  const value = useMemo(() => ({ pending, origin: pending ? origin : null, navigate }), [pending, origin, navigate]);
  return <ListingContext.Provider value={value}>{children}</ListingContext.Provider>;
}

export function useListing(): ListingContextValue {
  const context = useContext(ListingContext);
  if (!context) throw new Error("useListing debe usarse dentro de ListingProvider");
  return context;
}
