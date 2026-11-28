"use client";

import { useId } from "react";
import { PRICE_PRESETS } from "@/features/properties/constants";
import { formatAmount, rangeHint, type PriceCurrency } from "@/features/properties/utils/price-range";
import { cx } from "@/shared/lib/cx";
import { formatNumber } from "@/shared/lib/format";

/** Lo que se esta escribiendo: moneda y montos como texto de solo digitos. */
export type PriceDraft = { currency: PriceCurrency; min: string; max: string };

type PriceRangeFieldsProps = {
  value: PriceDraft;
  onChange: (value: PriceDraft) => void;
  /** Atajos de precio maximo. */
  presets?: boolean;
};

const CURRENCIES: { value: PriceCurrency; label: string; prefix: string }[] = [
  { value: "clp", label: "Pesos CLP", prefix: "$" },
  { value: "uf", label: "UF", prefix: "UF" },
];

/** Selector de moneda y campos "Desde" y "Hasta". Al cambiar de moneda se limpian los montos (son otra escala). */
export default function PriceRangeFields({ value, onChange, presets = false }: PriceRangeFieldsProps) {
  const uid = useId();
  const hint = rangeHint(value.currency, value.min, value.max);
  const prefix = CURRENCIES.find((item) => item.value === value.currency)?.prefix;

  return (
    <div>
      <fieldset className="min-w-0">
        <legend className="sr-only">Moneda del precio</legend>
        <div className="flex gap-1 rounded-full bg-sunken p-1">
          {CURRENCIES.map((item) => {
            const checked = value.currency === item.value;
            return (
              <label
                key={item.value}
                className={cx(
                  "flex min-h-9 flex-1 cursor-pointer items-center justify-center rounded-full px-3 text-sm font-semibold whitespace-nowrap transition-colors duration-(--duration-enter) has-focus-visible:ring-2 has-focus-visible:ring-focus",
                  checked ? "bg-ink text-on-ink" : "text-muted hover:text-ink",
                )}
              >
                <input type="radio" name={`${uid}-currency`} className="sr-only" checked={checked} onChange={() => onChange({ currency: item.value, min: "", max: "" })} />
                {item.label}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-3 grid grid-cols-2 gap-2">
        {(["min", "max"] as const).map((key) => (
          <div key={key} className="min-w-0">
            <label htmlFor={`${uid}-${key}`} className="px-1 text-xs font-semibold text-muted">
              {key === "min" ? "Desde" : "Hasta"}
            </label>
            <span className="mt-1 flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-sunken px-3 transition-colors focus-within:bg-surface focus-within:ring-2 focus-within:ring-accent/30">
              <span aria-hidden="true" className="text-xs font-semibold text-muted">
                {prefix}
              </span>
              <input
                id={`${uid}-${key}`}
                type="text"
                inputMode="numeric"
                autoComplete="off"
                placeholder={key === "min" ? "Mínimo" : "Máximo"}
                aria-describedby={hint ? `${uid}-hint` : undefined}
                value={value[key] ? formatNumber(Number(value[key])) : ""}
                onChange={(event) => onChange({ ...value, [key]: event.target.value.replace(/\D/g, "").slice(0, 11) })}
                className="w-full min-w-0 bg-transparent text-sm font-semibold text-ink tabular-nums outline-none placeholder:font-medium placeholder:text-muted"
              />
            </span>
          </div>
        ))}
      </div>

      <p id={`${uid}-hint`} role="status" className={cx("px-1 text-xs font-medium text-danger", hint ? "mt-2" : "sr-only")}>
        {hint}
      </p>

      {presets ? (
        <ul aria-label="Atajos de precio máximo" className="mt-3 flex flex-wrap gap-1.5">
          {PRICE_PRESETS[value.currency].map((amount) => {
            const chosen = value.max === String(amount) && !value.min;
            return (
              <li key={amount}>
                <button
                  type="button"
                  aria-pressed={chosen}
                  title="Usar este monto como precio máximo"
                  onClick={() => onChange({ ...value, min: "", max: chosen ? "" : String(amount) })}
                  className={cx(
                    "min-h-8 rounded-full border px-3 text-xs font-semibold transition-colors duration-(--duration-enter)",
                    chosen ? "border-accent bg-deep text-on-deep" : "border-line bg-surface text-ink hover:bg-sunken",
                  )}
                >
                  Hasta {formatAmount(amount, value.currency)}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
