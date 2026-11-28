import LazyContactForm from "@/features/site/components/LazyContactForm";
import { CONTACT } from "@/features/site/content";
import AppLink from "@/shared/components/core/AppLink";
import VerifiedName from "@/shared/components/core/VerifiedName";
import Media from "@/shared/components/core/Media";
import { SectionLabel } from "@/shared/components/core/Section";
import Icon, { type IconName } from "@/shared/components/ui/Icon";
import { SITE, whatsappUrl } from "@/shared/constants/site";

const channels: { icon: IconName; label: string; value: string; href: string; title: string; newTab?: boolean; verified?: boolean }[] = [
  {
    icon: "whatsapp",
    label: "WhatsApp",
    value: SITE.phoneDisplay,
    href: whatsappUrl(`Hola ${SITE.agentFirstName}, quiero consultar por una propiedad.`),
    title: "Abrir WhatsApp para escribirle a la corredora, en una pestaña nueva",
    newTab: true,
    verified: true,
  },
  { icon: "phone", label: "Teléfono", value: SITE.phoneDisplay, href: SITE.phoneHref, title: "Llamar a la corredora desde tu teléfono" },
  { icon: "mail", label: "Correo", value: SITE.email, href: `mailto:${SITE.email}`, title: "Escribir un correo a la corredora" },
];

/** Contacto: una tarjeta dividida. Panel verde con la corredora, su horario y sus canales; formulario a la derecha. */
export default function ContactSection() {
  return (
    <section id="contacto" aria-labelledby="contacto-title" className="bg-sunken py-20 md:py-28">
      <div className="container-page">
        <div className="grid overflow-hidden rounded-[2.5rem] bg-surface shadow-raised lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative isolate overflow-hidden bg-forest p-6 text-on-ink [--color-focus:var(--color-gold)] sm:p-10">
            {/* Circulos decorativos: profundidad sin imagen. */}
            <span aria-hidden="true" data-decorative className="absolute -top-24 -right-24 -z-10 size-72 rounded-full border-[3rem] border-gold/15" />
            <span aria-hidden="true" data-decorative className="absolute -bottom-16 -left-10 -z-10 size-52 rounded-full bg-gold/10" />

            <div data-reveal>
              <SectionLabel className="hx-metal text-ink">{CONTACT.label}</SectionLabel>
              <h2 id="contacto-title" className="mt-5 text-title font-semibold">
                {CONTACT.title}
              </h2>
              <p className="mt-4 max-w-md text-lg">{CONTACT.intro}</p>

              <div className="mt-8 flex items-center gap-4">
                <span className="relative size-16 shrink-0">
                  <Media src={SITE.avatar} alt={SITE.avatarAlt} title={SITE.avatarTitle} width={128} height={128} sizes="64px" className="size-full rounded-full bg-surface object-cover ring-4 ring-gold/60" />
                  <span aria-hidden="true" className="absolute right-0.5 bottom-0.5 size-4 rounded-full border-2 border-forest bg-online" />
                </span>
                <p>
                  <span className="block text-lg leading-tight font-semibold">{SITE.agent}</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-gold">
                    <Icon name="clock" className="size-4" />
                    {SITE.hours}
                  </span>
                </p>
              </div>
              <p className="mt-5 flex items-start gap-2 font-medium">
                <Icon name="pin" className="mt-1 size-4 shrink-0 text-gold" />
                Cobertura: {SITE.coverageLabel}, Chile
              </p>

              <ul className="mt-8 grid gap-3">
                {channels.map((channel) => (
                  <li key={channel.label}>
                    <AppLink
                      href={channel.href}
                      title={channel.title}
                      target={channel.newTab ? "_blank" : undefined}
                      className="group flex min-h-16 items-center gap-4 rounded-full bg-surface py-2 pr-5 pl-2 text-ink shadow-soft transition-transform duration-(--duration-enter) ease-(--ease-standard) hover:-translate-y-0.5"
                    >
                      <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-on-ink transition-colors duration-(--duration-enter) group-hover:bg-accent">
                        <Icon name={channel.icon} className="hx-wiggle size-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm text-muted">{channel.verified ? <VerifiedName /> : channel.label}</span>
                        <span className="block font-semibold break-all">{channel.value}</span>
                      </span>
                      <Icon name="arrow-up-right" className="hx-nudge size-5 shrink-0 text-muted" />
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <LazyContactForm />
        </div>
      </div>
    </section>
  );
}
