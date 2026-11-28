import { cx } from "@/shared/lib/cx";
import { formatShortDate } from "@/shared/lib/format";

/** Fecha de publicacion, discreta: "Publicado: 27 oct. 2026". Va en toda tarjeta y en la ficha. */
export default function PublishedDate({ date, className }: { date: string; className?: string }) {
  return (
    <span className={cx("block text-xs text-muted", className)}>
      Publicado: <time dateTime={date}>{formatShortDate(date)}</time>
    </span>
  );
}
