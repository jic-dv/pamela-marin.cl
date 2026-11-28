"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useListing } from "@/features/properties/components/ListingProvider";
import type { SearchFilters } from "@/features/properties/schemas/search-params";
import { buildSearchQuery } from "@/features/properties/utils/search-query";
import Icon from "@/shared/components/ui/Icon";
import Spinner from "@/shared/components/ui/Spinner";

const DELAY = 450;

/**
 * Buscador libre de la barra del listado: filtra mientras se escribe (con una pausa corta) o al pulsar Enter, sin mover la pagina
 * ni llenar el historial. Mientras busca, el spinner ocupa el lugar de la lupa. Sin JS es un formulario GET normal.
 */
export default function KeywordSearch({ filters }: { filters: SearchFilters }) {
  const id = useId();
  const { navigate, pending, origin } = useListing();
  const [value, setValue] = useState(filters.q ?? "");
  const sent = useRef(filters.q ?? "");
  const timer = useRef(0);
  const loading = pending && origin === "keyword";

  // Si el filtro cambia desde fuera (chip, volver atras, buscador de la portada) el campo lo refleja.
  useEffect(() => {
    const current = filters.q ?? "";
    if (current !== sent.current) {
      sent.current = current;
      setValue(current);
    }
  }, [filters.q]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const search = (text: string) => {
    window.clearTimeout(timer.current);
    const q = text.trim();
    if (q === sent.current) return;
    sent.current = q;
    const query = buildSearchQuery({ ...filters, q: q || undefined, pagina: 1 });
    navigate(query ? `/?${query}` : "/", "keyword", { replace: true, scroll: false });
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    search(value);
  };

  return (
    <form role="search" action="/" method="get" onSubmit={onSubmit} aria-label="Buscar en el listado">
      <label htmlFor={id} className="sr-only">
        Buscar por cualquier dato de la propiedad
      </label>
      <span className="flex min-h-13 items-center gap-3 rounded-full border border-line bg-sunken pr-2 pl-5 transition-[background-color,border-color,box-shadow] duration-(--duration-enter) focus-within:border-accent focus-within:bg-surface focus-within:ring-3 focus-within:ring-accent/20 hover:border-accent/50">
        <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center text-accent">
          {loading ? <Spinner className="size-5" /> : <Icon name="search" className="size-5" />}
        </span>
        <input
          id={id}
          type="search"
          name="q"
          value={value}
          maxLength={60}
          autoComplete="off"
          enterKeyHint="search"
          placeholder="Comuna, piscina, 3 dormitorios..."
          onChange={(event) => {
            const text = event.target.value;
            setValue(text);
            window.clearTimeout(timer.current);
            timer.current = window.setTimeout(() => search(text), DELAY);
          }}
          className="min-w-0 flex-1 bg-transparent py-2.5 pr-2 text-base font-medium text-ink outline-none placeholder:text-muted"
        />
      </span>
    </form>
  );
}
