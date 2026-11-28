"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import Icon, { type IconName } from "@/shared/components/ui/Icon";
import { cx } from "@/shared/lib/cx";

export type SelectOption = { value: string; label: string; group?: string };

type SelectFieldProps = {
  name: string;
  label: string;
  icon: IconName;
  options: SelectOption[];
  defaultValue?: string;
  /** Linea divisoria con el segmento anterior. */
  divider?: boolean;
};

type Placement = { up: boolean; alignRight: boolean };

const PANEL_MIN_WIDTH = 240;

/**
 * Selector personalizado (patron ARIA "select-only combobox"): boton + listbox. La lista se abre con bordes
 * redondeados y sombra suave, se reubica si no cabe (arriba / alineada a la derecha), se navega con teclado y
 * no deja borde de foco al hacer clic (solo con teclado). El valor viaja en un input oculto para el formulario.
 */
export default function SelectField({ name, label, icon, options, defaultValue = "", divider = true }: SelectFieldProps) {
  const uid = useId();
  const triggerId = `${uid}-trigger`;
  const labelId = `${uid}-label`;
  const valueId = `${uid}-value`;
  const listId = `${uid}-list`;

  const wrapper = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: "", timer: 0 });

  const [value, setValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [placement, setPlacement] = useState<Placement>({ up: false, alignRight: false });

  const selectedIndex = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  );
  const selected = options[selectedIndex];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  // La opcion activa se mantiene a la vista al navegar con teclado. Se desplaza solo la lista (scrollIntoView
  // tambien moveria la pagina cuando la lista esta cerca del borde de la ventana).
  useEffect(() => {
    const box = list.current;
    const option = open ? document.getElementById(`${uid}-opt-${active}`) : null;
    if (!box || !option) return;
    const top = option.offsetTop;
    const bottom = top + option.offsetHeight;
    if (top < box.scrollTop) box.scrollTop = top - 6;
    else if (bottom > box.scrollTop + box.clientHeight) box.scrollTop = bottom - box.clientHeight + 6;
  }, [open, active, uid]);

  function openList(index = selectedIndex) {
    // Lectura de geometria antes de cambiar el DOM: decide si abre hacia arriba o se alinea a la derecha.
    const rect = trigger.current?.getBoundingClientRect();
    if (rect) {
      const below = window.innerHeight - rect.bottom;
      setPlacement({ up: below < 300 && rect.top > below, alignRight: rect.left + Math.max(rect.width, PANEL_MIN_WIDTH) > window.innerWidth - 16 });
    }
    setActive(index);
    setOpen(true);
  }

  function choose(index: number) {
    const option = options[index];
    if (option) setValue(option.value);
    setOpen(false);
    trigger.current?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const last = options.length - 1;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
        event.preventDefault();
        openList();
      }
      return;
    }
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setActive((index) => Math.min(index + 1, last));
        break;
      case "ArrowUp":
        event.preventDefault();
        setActive((index) => Math.max(index - 1, 0));
        break;
      case "Home":
        event.preventDefault();
        setActive(0);
        break;
      case "End":
        event.preventDefault();
        setActive(last);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        choose(active);
        break;
      case "Escape":
        event.preventDefault();
        setOpen(false);
        break;
      case "Tab":
        setOpen(false);
        break;
      default:
        if (event.key.length === 1 && !event.ctrlKey && !event.metaKey) {
          // Busqueda por letras: acumula lo escrito durante medio segundo.
          window.clearTimeout(typed.current.timer);
          typed.current.text += event.key.toLowerCase();
          typed.current.timer = window.setTimeout(() => (typed.current.text = ""), 500);
          const match = options.findIndex((option) => option.label.toLowerCase().startsWith(typed.current.text));
          if (match >= 0) setActive(match);
        }
    }
  }

  const groups = options.reduce<{ label: string | undefined; items: { option: SelectOption; index: number }[] }[]>((acc, option, index) => {
    const current = acc[acc.length - 1];
    if (current && current.label === option.group) current.items.push({ option, index });
    else acc.push({ label: option.group, items: [{ option, index }] });
    return acc;
  }, []);

  const renderOption = ({ option, index }: { option: SelectOption; index: number }) => (
    <li
      key={option.value}
      id={`${uid}-opt-${index}`}
      role="option"
      aria-selected={option.value === value}
      onPointerMove={() => setActive(index)}
      onClick={() => choose(index)}
      className={cx(
        "flex cursor-pointer items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-sm transition-[background-color,color,translate] duration-200 ease-(--ease-standard)",
        // Seleccionada: tinte azul. Bajo el puntero o el teclado: fondo suave y un leve desplazamiento.
        option.value === value ? "bg-deep font-semibold text-on-deep" : "font-medium",
        index === active && (option.value === value ? "translate-x-0.5" : "translate-x-0.5 bg-sunken"),
      )}
    >
      {option.label}
      {option.value === value ? <Icon name="check" className="size-4 shrink-0 text-accent" /> : null}
    </li>
  );

  return (
    <div
      ref={wrapper}
      className={cx(
        // Hover y abierto: el campo se aclara a blanco con sombra suave (sin borde), el icono se balancea y la flecha
        // baja. Solo con teclado hay un filo gris tenue para que se vea donde esta el foco.
        "group relative rounded-[1.5rem] px-5 py-3 transition-[background-color,box-shadow] duration-200 ease-(--ease-standard) md:min-w-0 md:flex-1 md:rounded-full md:py-2",
        "hover:bg-surface hover:shadow-soft has-[button:focus-visible]:bg-surface has-[button:focus-visible]:ring-1 has-[button:focus-visible]:ring-ink/40",
        open && "bg-surface shadow-soft",
        divider && "border-t border-line md:border-t-0 md:border-l",
      )}
    >
      <label id={labelId} htmlFor={triggerId} className="flex items-center gap-1.5 text-xs font-medium whitespace-nowrap text-muted">
        <Icon name={icon} className="hx-wiggle size-3.5 text-accent" />
        {label}
      </label>
      <input type="hidden" name={name} value={value} />
      <button
        ref={trigger}
        id={triggerId}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={`${labelId} ${valueId}`}
        aria-activedescendant={open ? `${uid}-opt-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        className="mt-0.5 flex w-full cursor-pointer items-center justify-between gap-2 text-left text-[0.9375rem] font-semibold text-ink outline-none"
      >
        <span id={valueId} className="truncate">
          {selected?.label}
        </span>
        <Icon name="chevron-down" className={cx("size-4 shrink-0 transition-[rotate,translate,color] duration-200", open ? "rotate-180 text-accent" : "text-muted group-hover:translate-y-0.5 group-hover:text-ink")} />
      </button>

      {open ? (
        // El panel redondeado recorta; la lista desplazable va dentro, asi la barra no pisa los bordes y el scroll
        // no pasa a la pagina (overscroll-contain).
        <div
          className={cx(
            "hx-pop absolute z-50 w-max max-w-[min(22rem,calc(100vw-2rem))] min-w-[max(100%,15rem)] overflow-hidden rounded-[1.5rem] border border-line bg-surface p-1.5 text-ink shadow-raised",
            placement.up ? "bottom-full mb-3 origin-bottom" : "top-full mt-3 origin-top",
            placement.alignRight ? "right-0" : "left-0",
          )}
        >
        <ul ref={list} id={listId} role="listbox" aria-labelledby={labelId} className="hx-options relative max-h-[min(17rem,58vh)] overflow-y-auto overscroll-contain pr-1">
          {groups.map((group, groupIndex) =>
            group.label ? (
              <li key={group.label} role="presentation">
                <ul role="group" aria-label={group.label}>
                  <li role="presentation" aria-hidden="true" className={cx("px-3.5 pt-2 pb-1 text-xs font-semibold text-muted", groupIndex > 0 && "mt-1 border-t border-line pt-3")}>
                    {group.label}
                  </li>
                  {group.items.map(renderOption)}
                </ul>
              </li>
            ) : (
              group.items.map(renderOption)
            ),
          )}
        </ul>
        </div>
      ) : null}
    </div>
  );
}
