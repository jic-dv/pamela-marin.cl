import AppLink from "@/shared/components/core/AppLink";
import Media from "@/shared/components/core/Media";
import VerifiedName from "@/shared/components/core/VerifiedName";
import FloatingContact from "@/shared/components/ui/FloatingContact";
import Icon, { type IconName } from "@/shared/components/ui/Icon";
import ScrollTopButton from "@/shared/components/ui/ScrollTopButton";
import { SITE, whatsappUrl } from "@/shared/constants/site";

const options: { icon: IconName; label: string; detail: string; href: string; title: string; tone: string; newTab?: boolean }[] = [
  {
    icon: "whatsapp",
    label: "WhatsApp",
    detail: SITE.phoneDisplay,
    href: whatsappUrl(`Hola ${SITE.agentFirstName}, vi el sitio y quiero consultar por una propiedad.`),
    title: "Escribir por WhatsApp a la corredora, en una pestaña nueva",
    tone: "bg-whatsapp text-white",
    newTab: true,
  },
  { icon: "mail", label: "Correo", detail: SITE.email, href: `mailto:${SITE.email}`, title: "Escribir un correo a la corredora", tone: "bg-ink text-gold" },
];

/** Controles flotantes de todas las paginas: volver arriba (izquierda) y contacto rapido con la corredora (derecha). */
export default function ContactDock() {
  return (
    <>
      <ScrollTopButton />
      <FloatingContact avatar={<Media src={SITE.avatar} alt={SITE.avatarAlt} title="Abrir las opciones de contacto" width={96} height={96} sizes="48px" className="size-full object-cover" />}>
        <div className="flex items-center gap-3 rounded-[1.25rem] bg-sunken p-3">
          <span className="relative size-11 shrink-0">
            <Media src={SITE.avatar} alt={SITE.avatarAlt} title={SITE.avatarTitle} width={88} height={88} sizes="44px" className="size-full rounded-full object-cover" />
            <span aria-hidden="true" className="absolute right-0 bottom-0 size-3 rounded-full border-2 border-sunken bg-online" />
          </span>
          <p className="min-w-0">
            <VerifiedName className="text-sm leading-tight font-semibold" />
            <span className="block text-sm text-muted">{SITE.hours}</span>
          </p>
        </div>
        <p className="mt-3 px-2 text-sm text-muted">¿Cómo prefieres conversar?</p>
        <ul className="mt-2 grid grid-cols-[minmax(0,1fr)] gap-1">
          {options.map((option) => (
            <li key={option.label} className="min-w-0">
              <AppLink
                href={option.href}
                title={option.title}
                target={option.newTab ? "_blank" : undefined}
                className="group flex items-center gap-3 rounded-2xl p-2 transition-colors duration-(--duration-enter) hover:bg-sunken"
              >
                <span aria-hidden="true" className={`grid size-10 shrink-0 place-items-center rounded-full ${option.tone}`}>
                  <Icon name={option.icon} className="hx-wiggle size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{option.label}</span>
                  <span className="block text-[0.8125rem] leading-snug text-muted [overflow-wrap:anywhere]">{option.detail}</span>
                </span>
                <Icon name="arrow-up-right" className="hx-nudge size-4 shrink-0 text-muted" />
              </AppLink>
            </li>
          ))}
        </ul>
      </FloatingContact>
    </>
  );
}
