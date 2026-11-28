import type { ReactNode } from "react";
import Icon, { type IconName } from "@/shared/components/ui/Icon";

type DetailSectionProps = {
  id: string;
  icon: IconName;
  title: string;
  children: ReactNode;
};

/** Bloque de la ficha: tarjeta con icono y h2, que aparece en cascada al entrar en pantalla. */
export default function DetailSection({ id, icon, title, children }: DetailSectionProps) {
  return (
    <section aria-labelledby={`${id}-title`} data-reveal className="rounded-[2rem] border border-line bg-surface p-5 shadow-soft sm:p-8">
      <div className="group flex items-center gap-3">
        <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-2xl bg-deep text-accent transition-colors duration-(--duration-enter) group-hover:bg-accent group-hover:text-on-accent">
          <Icon name={icon} className="hx-wiggle size-5" />
        </span>
        <h2 id={`${id}-title`} className="text-2xl font-semibold">
          {title}
        </h2>
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}
