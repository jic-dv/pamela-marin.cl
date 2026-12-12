import type { Property } from "@/features/properties/schemas/property";
import Icon from "@/shared/components/ui/Icon";
import { cx } from "@/shared/lib/cx";

const STATUS = {
  reservada: { label: "Reservada", icon: "reservada", tone: "bg-danger text-white" },
  vendida: { label: "Vendida", icon: "check", tone: "bg-ink text-gold" },
} as const;

/** Insignia de una propiedad reservada (roja) o vendida (negra y dorada). Va junto a la de operacion, y sobre la foto en la ficha. */
export default function StatusBadge({ status, className }: { status: Property["status"]; className?: string }) {
  if (status === "activa") return null;
  const { label, icon, tone } = STATUS[status];
  return (
    <span className={cx("inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold tracking-wide whitespace-nowrap uppercase shadow-raised ring-2 ring-white", tone, className)}>
      <Icon name={icon} className="size-3.5" />
      {label}
    </span>
  );
}
