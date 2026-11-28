import type { Property } from "@/features/properties/schemas/property";
import Icon, { type IconName } from "@/shared/components/ui/Icon";
import { cx } from "@/shared/lib/cx";

const STYLES: Record<string, { icon: IconName; className: string }> = {
  venta: { icon: "wallet", className: "hx-metal text-ink" },
  arriendo: { icon: "key", className: "bg-accent text-on-accent" },
  "arriendo-temporal": { icon: "calendar", className: "border border-gold/60 bg-ink text-gold" },
};

/** Insignia obligatoria en toda tarjeta y ficha: Venta, Arriendo o Arriendo temporal, cada una con su color e icono. */
export default function OperationBadge({ operation, className }: { operation: Property["operation"]; className?: string }) {
  const style = STYLES[operation.slug] ?? { icon: "check" as const, className: "bg-ink text-on-ink" };
  return (
    <span className={cx("inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold whitespace-nowrap shadow-soft", style.className, className)}>
      <Icon name={style.icon} className="size-3.5" />
      {operation.label}
    </span>
  );
}
