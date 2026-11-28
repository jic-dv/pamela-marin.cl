import { cx } from "@/shared/lib/cx";

/** Spinner de borde: solo rota con transform (compositor). Con movimiento reducido pulsa en vez de girar. */
export default function Spinner({ className = "size-4" }: { className?: string }) {
  return <span aria-hidden="true" className={cx("inline-block shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-pulse", className)} />;
}
