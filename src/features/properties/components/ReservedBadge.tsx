import Icon from "@/shared/components/ui/Icon";
import { cx } from "@/shared/lib/cx";

/** Insignia roja de una propiedad con reserva en curso. Va junto a la de operacion, y sobre la foto en la ficha. */
export default function ReservedBadge({ className }: { className?: string }) {
  return (
    <span className={cx("inline-flex w-fit items-center gap-1.5 rounded-full bg-danger px-3 py-1.5 text-xs font-extrabold tracking-wide whitespace-nowrap text-white uppercase shadow-raised ring-2 ring-white", className)}>
      <Icon name="reservada" className="size-3.5" />
      Reservada
    </span>
  );
}
