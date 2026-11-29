import { FOOTER } from "@/features/site/content";
import AppLink from "@/shared/components/core/AppLink";
import BrandLogo from "@/shared/components/core/BrandLogo";
import { buttonVariants } from "@/shared/components/core/Button";
import VerifiedName from "@/shared/components/core/VerifiedName";
import Icon, { type IconName } from "@/shared/components/ui/Icon";
import SocialIcon from "@/shared/components/ui/SocialIcon";
import { LEGAL_LINKS, NAV_LINKS, SITE, whatsappUrl } from "@/shared/constants/site";

const link = "hx-underline text-on-ink-muted transition-colors duration-(--duration-enter) hover:text-gold";
const heading = "text-sm font-semibold tracking-[0.16em] text-gold uppercase";

const contacts: { icon: IconName; label: string; value: string; href: string; title: string; newTab?: boolean }[] = [
  { icon: "whatsapp", label: "WhatsApp", value: SITE.phoneDisplay, href: whatsappUrl(`Hola ${SITE.agentFirstName}, quiero consultar por una propiedad.`), title: "Escribir por WhatsApp a la corredora, en una pestaña nueva", newTab: true },
  { icon: "mail", label: "Correo", value: SITE.email, href: `mailto:${SITE.email}`, title: "Escribir un correo a la corredora" },
  { icon: "pin", label: "Desde dónde opera", value: `${SITE.address.street}, ${SITE.address.city}, ${SITE.address.region}`, href: SITE.address.mapsUrl, title: "Ver la dirección en Google Maps, en una pestaña nueva", newTab: true },
  { icon: "agency", label: "ChilePropiedades", value: "Ver mi perfil de corredora", href: SITE.chilePropiedades, title: "Abrir el perfil de Pamela Marín en ChilePropiedades, en una pestaña nueva", newTab: true },
];

/** Footer negro y dorado: llamada a vender, logo completo, contacto verificado, secciones y legal. */
export default function Footer({ searches }: { searches: readonly { href: string; label: string; title: string }[] }) {
  return (
    <footer className="relative overflow-hidden bg-ink pt-16 pb-20 text-on-ink [--color-focus:var(--color-gold)]">
      <div className="container-page">
        <div data-reveal className="hx-metal relative isolate grid gap-6 overflow-hidden rounded-[2rem] p-7 text-ink [--color-focus:var(--color-ink)] sm:p-10 md:grid-cols-[1fr_auto] md:items-center">
          <span aria-hidden="true" data-decorative className="absolute -top-20 right-24 -z-10 size-56 rounded-full border-[2.5rem] border-white/25" />
          <div>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{FOOTER.cta}</h2>
            <p className="mt-3 max-w-xl text-lg">{FOOTER.ctaText}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <AppLink
              href={whatsappUrl(`Hola ${SITE.agentFirstName}, quiero vender o arrendar mi propiedad.`)}
              title="Escribir por WhatsApp para vender o arrendar tu propiedad, en una pestaña nueva"
              target="_blank"
              className={buttonVariants({ variant: "primary", size: "lg", className: "group hx-shine" })}
            >
              <Icon name="whatsapp" className="hx-wiggle size-5 text-gold" />
              {FOOTER.button}
            </AppLink>
            <AppLink href="/#propiedades" title="Ir al listado de propiedades publicadas" className={buttonVariants({ variant: "outline", size: "lg", className: "group" })}>
              Ver propiedades
              <Icon name="arrow-right" className="hx-nudge-x size-4" />
            </AppLink>
          </div>
        </div>

        <div data-reveal className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.5fr_0.7fr_0.9fr]">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <AppLink href="/" title="Volver al inicio del sitio" className="inline-flex rounded-2xl">
              <BrandLogo variant="full" />
              <span className="sr-only">{SITE.name}, inicio</span>
            </AppLink>
            <p className="mt-4 max-w-xs text-on-ink-muted">{FOOTER.about}</p>
            <p className="mt-6 text-sm font-semibold">{FOOTER.social}</p>
            <ul className="mt-3 flex gap-3">
              {SITE.social.map((network) => (
                <li key={network.label}>
                  <AppLink
                    href={network.href}
                    title={`Abrir el perfil de ${SITE.name} en ${network.label}, en una pestaña nueva`}
                    target="_blank"
                    className="group grid size-11 place-items-center rounded-full border border-gold/30 bg-white/[0.04] text-gold transition-colors duration-(--duration-enter) hover:bg-gold hover:text-ink"
                  >
                    <SocialIcon name={network.icon} className="hx-wiggle size-5" />
                    <span className="sr-only">{network.label}</span>
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={heading}>Contacto</p>
            <p className="mt-4 text-lg font-semibold">
              <VerifiedName />
            </p>
            <p className="mt-1 inline-flex items-center gap-2 rounded-full border border-gold/40 px-3 py-1 text-sm font-semibold text-gold">
              <Icon name="clock" className="size-4" />
              {SITE.hours}
            </p>
            <ul className="mt-5 grid gap-3">
              {contacts.map((item) => (
                <li key={item.label}>
                  <AppLink href={item.href} title={item.title} target={item.newTab ? "_blank" : undefined} className="group flex items-center gap-3">
                    <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full border border-gold/30 bg-white/[0.04] text-gold transition-colors duration-(--duration-enter) group-hover:bg-gold group-hover:text-ink">
                      <Icon name={item.icon} className="hx-wiggle size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-on-ink-muted">{item.label}</span>
                      <span className="hx-underline font-semibold break-words">{item.value}</span>
                    </span>
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Secciones del sitio (pie de página)">
            <p className={heading}>Secciones</p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <AppLink href={item.href} title={item.title} className={link}>
                    {item.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Información legal">
            <p className={heading}>Legal</p>
            <ul className="mt-4 space-y-2.5">
              {LEGAL_LINKS.map((item) => (
                <li key={item.href}>
                  <AppLink href={item.href} title={item.title} className={link}>
                    {item.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {searches.length > 0 ? (
          <nav aria-label="Búsquedas por tipo y zona" className="mt-14 border-t border-gold/20 pt-8">
            <p className={heading}>Propiedades en Chiloé y el sur de Chile</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5">
              {searches.map((item) => (
                <li key={item.href}>
                  <AppLink href={item.href} title={item.title} className={link}>
                    {item.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}

        <div className="mt-8 flex flex-col gap-4 border-t border-gold/20 py-6 text-sm text-on-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}.
          </p>
          <AppLink href="#top" title="Volver al comienzo de la página" className="group inline-flex items-center gap-2 self-start rounded-full border border-gold/30 py-2 pr-4 pl-2 text-on-ink transition-colors hover:border-gold hover:bg-white/5 sm:self-auto">
            <span aria-hidden="true" className="grid size-7 place-items-center rounded-full bg-gold text-ink">
              <Icon name="arrow-up" className="hx-hop size-4" />
            </span>
            Volver arriba
          </AppLink>
        </div>
      </div>

    </footer>
  );
}
