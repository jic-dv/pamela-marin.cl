"use client";

import { useState, type FormEvent } from "react";
import { useListing } from "@/features/properties/components/ListingProvider";
import PriceRangeFields, { type PriceDraft } from "@/features/properties/components/PriceRangeFields";
import type { SearchFilters } from "@/features/properties/schemas/search-params";
import { normalizeRange, parseAmount } from "@/features/properties/utils/price-range";
import { searchHref } from "@/features/properties/utils/search-query";
import Icon from "@/shared/components/ui/Icon";
import Spinner from "@/shared/components/ui/Spinner";

/** Filtro de precio de la barra del listado: moneda, desde y hasta. Al aplicar, el spinner reemplaza el icono. */
export default function PriceDeckFilter({ filters }: { filters: SearchFilters }) {
  const { navigate, pending, origin } = useListing();
  const loading = pending && origin === "price";
  const [draft, setDraft] = useState<PriceDraft>({ currency: filters.moneda ?? "clp", min: filters.min ? String(filters.min) : "", max: filters.max ? String(filters.max) : "" });

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const range = normalizeRange(draft.currency, parseAmount(draft.min), parseAmount(draft.max));
    navigate(searchHref({ ...filters, moneda: undefined, min: undefined, max: undefined, ...range, pagina: 1 }), "price", { scroll: false });
  };

  return (
    <form onSubmit={onSubmit} aria-label="Filtrar por precio">
      {/* Los atajos son montos de venta: en arriendo no aplican. */}
      <PriceRangeFields value={draft} onChange={setDraft} presets={!filters.op || filters.op === "venta"} />
      <button
        type="submit"
        aria-busy={loading || undefined}
        title="Aplicar el rango de precio al listado"
        className="group hx-shine mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-accent text-sm font-semibold text-on-accent transition-colors duration-(--duration-enter) [--color-focus:oklch(1_0_0)] hover:bg-accent-hover"
      >
        {loading ? <Spinner className="size-4" /> : <Icon name="search" className="hx-wiggle size-4" />}
        Aplicar precio
      </button>
    </form>
  );
}
