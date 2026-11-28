import AppLink from "@/shared/components/core/AppLink";
import Icon, { type IconName } from "@/shared/components/ui/Icon";

type BreadcrumbsProps = {
  /** Nombre e icono de la pagina actual. */
  current: string;
  icon: IconName;
};

const crumb = "group inline-flex min-h-9 items-center gap-2 rounded-full px-3 text-sm font-semibold text-ink transition-colors duration-(--duration-enter) hover:bg-deep";

/** Ruta de navegacion en pildora, con la pagina actual resaltada. */
export default function Breadcrumbs({ current, icon }: BreadcrumbsProps) {
  return (
    <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-3">
      <ol className="flex max-w-full flex-wrap items-center gap-0.5 rounded-[1.5rem] border border-line bg-surface p-1 shadow-soft">
        <li>
          <AppLink href="/" title="Volver al inicio del sitio" className={crumb}>
            <Icon name="casa" className="hx-wiggle size-4 text-accent" />
            Inicio
          </AppLink>
        </li>
        <li aria-hidden="true" className="text-muted">
          <Icon name="chevron-right" className="size-4" />
        </li>
        <li>
          <AppLink href="/#propiedades" title="Ver todas las propiedades publicadas" className={crumb}>
            <Icon name="todas" className="hx-wiggle size-4 text-accent" />
            Propiedades
          </AppLink>
        </li>
        <li aria-hidden="true" className="text-muted">
          <Icon name="chevron-right" className="size-4" />
        </li>
        <li aria-current="page" className="inline-flex min-h-9 items-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-on-accent">
          <Icon name={icon} className="size-4" />
          {current}
        </li>
      </ol>
    </nav>
  );
}
