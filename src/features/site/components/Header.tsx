import MobileMenu from "@/features/site/components/MobileMenu";
import NavLinks from "@/features/site/components/NavLinks";
import AppLink from "@/shared/components/core/AppLink";
import BrandLogo from "@/shared/components/core/BrandLogo";
import { buttonVariants } from "@/shared/components/core/Button";
import Media from "@/shared/components/core/Media";
import VerifiedName from "@/shared/components/core/VerifiedName";
import Icon from "@/shared/components/ui/Icon";
import { SITE, whatsappUrl } from "@/shared/constants/site";

const secondary = "group inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/20 text-sm font-semibold text-on-ink transition-colors duration-(--duration-enter) hover:border-gold hover:bg-white/10";

/**
 * Header negro y dorado: logo, navegacion en pildora al centro y boton de contacto a la derecha. En la
 * portada se funde con el negro del hero (hx-header).
 */
export default function Header() {
  return (
    <header className="hx-header sticky top-0 z-50 pt-2">
      <div className="container-page relative flex h-20 items-center justify-between gap-3">
        {/* Sin animacion al pasar el puntero (decision del cliente): solo lleva al inicio. */}
        <AppLink href="/" title="Volver a la portada del sitio" className="flex shrink-0 items-center rounded-2xl">
          <BrandLogo />
          <span className="sr-only">{SITE.name}, inicio</span>
        </AppLink>

        <nav aria-label="Principal" className="hidden lg:block">
          <NavLinks variant="bar" />
        </nav>

        <div className="flex items-center gap-2">
          {/* Sin foto (decision del cliente): solo lleva al formulario. */}
          <AppLink href="/#contacto" title="Ir al formulario y los datos de contacto" className={buttonVariants({ variant: "gold", size: "lg", className: "group hx-shine min-h-12 max-sm:hidden" })}>
            <Icon name="chat" className="hx-wiggle size-5" />
            Contacto
          </AppLink>

          <MobileMenu>
            <div className="hx-rise rounded-[1.75rem] border border-gold/30 bg-ink/60 p-4 [--hx-delay:250ms]">
              <div className="flex items-center gap-3">
                <span className="relative size-14 shrink-0">
                  <Media src={SITE.avatar} alt={SITE.avatarAlt} title={SITE.avatarTitle} width={112} height={112} sizes="56px" className="size-full rounded-full bg-surface object-cover ring-2 ring-gold/60" />
                  <span aria-hidden="true" className="absolute right-0 bottom-0 size-3.5 rounded-full border-2 border-ink bg-online" />
                </span>
                <p className="min-w-0">
                  <VerifiedName className="block leading-tight font-semibold" />
                  <span className="mt-1 flex items-center gap-1.5 text-sm text-gold">
                    <Icon name="clock" className="size-4 shrink-0" />
                    {SITE.hours}
                  </span>
                </p>
              </div>
              <AppLink
                href={whatsappUrl(`Hola ${SITE.agentFirstName}, vi tu sitio y quiero consultar por una propiedad.`)}
                title="Abrir una conversación de WhatsApp con la corredora, en una pestaña nueva"
                target="_blank"
                className={buttonVariants({ variant: "whatsapp", size: "lg", className: "group hx-shine mt-4 w-full" })}
              >
                <Icon name="whatsapp" className="hx-wiggle size-5" />
                Escribir por WhatsApp
              </AppLink>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <AppLink href={SITE.phoneHref} title="Llamar a la corredora desde tu teléfono" className={secondary}>
                  <Icon name="phone" className="hx-wiggle size-4 text-gold" />
                  Llamar
                </AppLink>
                <AppLink href={`mailto:${SITE.email}`} title="Escribir un correo a la corredora" className={secondary}>
                  <Icon name="mail" className="hx-wiggle size-4 text-gold" />
                  Correo
                </AppLink>
              </div>
            </div>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
