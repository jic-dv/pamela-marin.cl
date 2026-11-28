import type { ReactNode } from "react";
import Icon from "@/shared/components/ui/Icon";
import { cn } from "@/shared/lib/cn";

type SectionProps = {
  id: string;
  /** Etiqueta en pildora sobre el titulo, como en Luxora ("Sobre nosotros"). */
  label?: string;
  title: string;
  intro?: ReactNode;
  align?: "start" | "center";
  tone?: "canvas" | "sunken";
  /** Menos aire en pantallas angostas, para que el contenido aparezca antes. */
  compact?: boolean;
  className?: string;
  children: ReactNode;
};

/** Etiqueta de seccion de Luxora: pildora gris con flecha. */
export function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("inline-flex items-center gap-1.5 rounded-full bg-sunken px-3.5 py-1.5 text-sm font-medium text-muted", className)}>
      <Icon name="corner-down-right" className="size-3.5" />
      {children}
    </p>
  );
}

/** Seccion con ritmo vertical, ancho maximo y encabezado h2 enlazado por aria-labelledby. */
export default function Section({ id, label, title, intro, align = "start", tone = "canvas", compact = false, className, children }: SectionProps) {
  const titleId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={titleId} className={cn(compact ? "pt-6 pb-12 lg:py-28" : "py-20 md:py-28", tone === "sunken" && "bg-sunken", className)}>
      <div className="container-page">
        <header data-reveal className={cn("mb-12 max-w-2xl", compact && "max-lg:mb-5", align === "center" && "mx-auto text-center")}>
          {label ? <SectionLabel>{label}</SectionLabel> : null}
          <h2 id={titleId} className={cn("text-title font-semibold", label && "mt-4", compact && "max-sm:mt-3 max-sm:text-[1.625rem]")}>
            {title}
          </h2>
          {intro ? <p className={cn("mt-3 text-lg text-muted", compact && "max-sm:hidden")}>{intro}</p> : null}
        </header>
        {children}
      </div>
    </section>
  );
}
