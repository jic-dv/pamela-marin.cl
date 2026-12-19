"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import Icon, { type IconName } from "@/shared/components/ui/Icon";
import { cx } from "@/shared/lib/cx";

type Tab = {
  /** Id del panel: tambien es el ancla (`/#tasacion`, `/#staff`). */
  id: string;
  label: string;
  icon: IconName;
  /** Insignia corta junto al nombre ("Nuevo"). */
  badge?: string;
  content: ReactNode;
};

/**
 * Pestanas con el patron ARIA de tabs: flechas, Inicio y Fin cambian de pestana, una sola entra al orden de tabulacion.
 * Los paneles llegan ya dibujados desde el servidor y los inactivos quedan con `hidden`: su texto sigue en el HTML.
 * Una ancla (`#staff`) abre su pestana.
 */
export default function TeamTabs({ tabs, label }: { tabs: readonly Tab[]; label: string }) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const list = useRef<HTMLDivElement>(null);

  /** Cambia de pestana y deja la barra a la vista: el panel nuevo puede tener otro alto y la pagina saltaria. */
  function select(index: number) {
    setActive(index);
    requestAnimationFrame(() => {
      const top = list.current?.getBoundingClientRect().top ?? 0;
      if (top < 96 || top > window.innerHeight - 120) list.current?.scrollIntoView({ block: "center" });
    });
  }

  useEffect(() => {
    const fromHash = () => {
      const index = tabs.findIndex((tab) => `#${tab.id}` === window.location.hash);
      if (index >= 0) setActive(index);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [tabs]);

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = tabs.length - 1;
    const next = { ArrowRight: index === last ? 0 : index + 1, ArrowLeft: index === 0 ? last : index - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    buttons.current[next]?.focus();
  }

  return (
    <>
      <div className="container-page flex justify-center pt-8 sm:pt-10">
        <div ref={list} role="tablist" aria-label={label} className="inline-flex max-w-full gap-1 rounded-full bg-on-ink/10 p-1.5 ring-1 ring-gold/35">
          {tabs.map((tab, index) => {
            const selected = index === active;
            return (
              <button
                key={tab.id}
                ref={(node) => {
                  buttons.current[index] = node;
                }}
                id={`${tab.id}-tab`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={tab.id}
                tabIndex={selected ? 0 : -1}
                title={`Ver ${tab.label.toLowerCase()}`}
                onClick={() => select(index)}
                onKeyDown={(event) => move(event, index)}
                className={cx(
                  "group inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors duration-(--duration-enter) ease-(--ease-standard) sm:px-5 sm:text-base",
                  selected ? "hx-metal text-ink" : "text-on-ink hover:bg-on-ink/10",
                )}
              >
                <Icon name={tab.icon} className="hx-wiggle size-4 shrink-0 sm:size-5" />
                {tab.label}
                {tab.badge ? (
                  <span className={cx("rounded-full px-2 py-0.5 text-[0.6875rem] leading-none font-bold uppercase", selected ? "bg-ink text-gold" : "bg-gold text-ink")}>{tab.badge}</span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {tabs.map((tab, index) => (
        <div key={tab.id} id={tab.id} role="tabpanel" aria-labelledby={`${tab.id}-tab`} hidden={index !== active} className="scroll-mt-28">
          {tab.content}
        </div>
      ))}
    </>
  );
}
