"use client";

import Link from "next/link";
import { useId, type ComponentProps } from "react";
import { FilterLoadingContext } from "@/features/properties/components/FilterIcon";
import { useListing } from "@/features/properties/components/ListingProvider";
import Spinner from "@/shared/components/ui/Spinner";
import { cx } from "@/shared/lib/cx";

type FilterLinkProps = Omit<ComponentProps<typeof Link>, "href" | "title" | "prefetch"> & {
  href: string;
  /** Obligatorio: describe el destino con otras palabras que el texto visible. */
  title: string;
  /** El enlace tiene un <FilterIcon>: el spinner reemplaza ese icono. Sin el, reemplaza todo el contenido. */
  iconSpinner?: boolean;
  /** Filtra sin mover la pagina (controles que quedan junto a los resultados). */
  keepScroll?: boolean;
};

/**
 * Enlace de filtro, orden, vista o paginado. Mantiene su href real (se puede abrir en otra pestaña y es
 * rastreable) pero la navegacion normal pasa por ListingProvider para mostrar el spinner mientras busca.
 * El spinner nunca empuja el contenido: ocupa el lugar del icono o, superpuesto, el del texto (que queda
 * transparente para conservar el ancho y el nombre accesible).
 */
export default function FilterLink({ href, title, children, onClick, className, iconSpinner = false, keepScroll = false, ...props }: FilterLinkProps) {
  const { navigate, origin } = useListing();
  // Se identifica el control y no su href: varios enlaces pueden apuntar al mismo destino (pagina 2 y "siguiente").
  const id = useId();
  const loading = origin === id;
  const overlay = loading && !iconSpinner;

  return (
    <Link
      href={href}
      title={title}
      prefetch={false}
      aria-busy={loading || undefined}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        navigate(href, id, keepScroll ? { scroll: false } : undefined);
      }}
      className={cx(className, overlay && "relative")}
      {...props}
    >
      <FilterLoadingContext value={loading}>{overlay ? <span className="opacity-0">{children}</span> : children}</FilterLoadingContext>
      {overlay ? (
        <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
          <Spinner className="size-4" />
        </span>
      ) : null}
    </Link>
  );
}
