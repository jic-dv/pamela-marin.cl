import Media from "@/shared/components/core/Media";
import { SITE } from "@/shared/constants/site";
import { cx } from "@/shared/lib/cx";

type BrandLogoProps = {
  /** "lockup": monograma y nombre en linea (header). "full": logo completo, para fondos oscuros amplios (footer). */
  variant?: "lockup" | "full";
  className?: string;
};

/**
 * Logo dorado de Pamela Marin. En el header se usa el monograma con el nombre en texto, para que se lea a poca altura;
 * ese conjunto va con `aria-hidden` y el nombre accesible lo pone el enlace que lo contiene. En el footer el `alt`
 * del logo completo nombra el enlace. El `title` repite el destino porque el globo de la imagen tapa el del enlace.
 */
export default function BrandLogo({ variant = "lockup", className }: BrandLogoProps) {
  if (variant === "full") {
    return <Media src={SITE.logo} alt={SITE.name} title="Volver al inicio del sitio" width={440} height={412} sizes="220px" className={cx("h-auto w-52", className)} />;
  }
  return (
    <span aria-hidden="true" className={cx("inline-flex items-center gap-2.5", className)}>
      <Media src={SITE.logoMark} alt={`Monograma de ${SITE.name}`} title="Volver a la portada del sitio" width={128} height={112} sizes="72px" priority className="h-14 w-auto shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="hx-metal-text text-base font-bold tracking-[0.1em] whitespace-nowrap uppercase">Pamela Marín</span>
        <span className="mt-1.5 text-[0.625rem] font-semibold tracking-[0.34em] text-on-ink-muted uppercase">Propiedades</span>
      </span>
    </span>
  );
}
