import type { ComponentProps } from "react";
import Spinner from "@/shared/components/ui/Spinner";
import { cx } from "@/shared/lib/cx";

export type ButtonVariant = "primary" | "accent" | "gold" | "olive" | "whatsapp" | "outline" | "ghost";
export type ButtonSize = "md" | "lg" | "icon";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold leading-none whitespace-nowrap " +
  "transition-colors duration-(--duration-enter) ease-(--ease-standard) disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  /** Boton principal: pildora negra que pasa a verde. */
  primary: "bg-ink text-on-ink hover:bg-accent",
  accent: "bg-accent text-on-accent hover:bg-accent-hover",
  gold: "hx-metal text-ink transition-[filter,translate] hover:brightness-110",
  whatsapp: "bg-whatsapp text-white hover:bg-whatsapp-hover",
  /** Ir a la ficha desde una tarjeta. */
  olive: "bg-olive text-white hover:bg-olive-hover",
  outline: "border border-line bg-surface text-ink shadow-soft hover:bg-sunken",
  ghost: "text-ink hover:bg-sunken",
};

const sizes: Record<ButtonSize, string> = {
  md: "min-h-11 px-5 text-[0.9375rem]",
  lg: "min-h-12 px-7 text-base",
  icon: "size-11",
};

export function buttonVariants({ variant = "primary", size = "md", className }: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
  return cx(base, variants[variant], sizes[size], className);
}

type ButtonProps = ComponentProps<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Muestra un spinner, marca aria-busy y bloquea el boton mientras dura la accion. */
  loading?: boolean;
};

export default function Button({ variant, size, loading = false, className, disabled, type = "button", children, ...props }: ButtonProps) {
  return (
    <button type={type} className={buttonVariants({ variant, size, className })} disabled={disabled || loading} aria-busy={loading || undefined} {...props}>
      {loading ? <Spinner /> : null}
      {children}
    </button>
  );
}
