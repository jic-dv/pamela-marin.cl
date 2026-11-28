import type { IconName } from "@/shared/components/ui/Icon";

/** Marca y datos de contacto de la corredora. Se cambian aqui y en ningun otro lugar. */
export const SITE = {
  name: "Pamela Marín Propiedades",
  shortName: "Pamela Marín",
  agent: "Pamela Marín",
  agentFirstName: "Pamela",
  tagline: "Gestión inmobiliaria personalizada en Chiloé y otras zonas de Chile",
  /** Zonas donde trabaja la corredora. */
  coverage: ["Chiloé", "Santiago", "Concepción", "Antofagasta"],
  coverageLabel: "Chiloé, Santiago, Concepción y Antofagasta",
  locale: "es-CL",
  phoneDisplay: "+56 9 5973 0585",
  phoneHref: "tel:+56959730585",
  whatsappNumber: "56959730585",
  email: "pamelamarin.propiedades@gmail.com",
  hours: "Atiende hasta las 18:00 pm",
  chilePropiedades:
    "https://chilepropiedades.cl/ver-corredora/80271283/pamela-marin/0",
  social: [
    { icon: "facebook", label: "Facebook", href: "https://www.facebook.com/share/19GbKuTWFS/" },
    { icon: "instagram", label: "Instagram", href: "https://www.instagram.com/pamelamarinpropiedades" },
    { icon: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@pamelamarin.propiedades" },
  ],
  address: {
    street: "Pasaje Zúñiga",
    city: "Quinchao",
    region: "Los Lagos",
    lat: -42.4748,
    lng: -73.4772,
    mapsUrl:
      "https://www.google.com/maps/search/Pasaje%20Z%C3%BA%C3%B1iga%2C%20Quinchao%2C%20Los%20Lagos%2C%20Chile/@-42.4748,-73.4772,17z?hl=en",
  },
  /** Logo completo (con nombre) y monograma. Se generan desde logo.png con scripts/make-logo-assets.mjs. */
  logo: "/images/logo/logo-completo.webp",
  logoMark: "/images/logo/logo-marca.webp",
  /** Encuadre en el rostro, generado desde el retrato con scripts/make-avatar.mjs. */
  avatar: "/images/pamela-marin/pamela-marin-avatar.webp",
  /** Retrato sin fondo para la portada. */
  portrait: "/images/pamela-marin/pamela-marin.webp",
  avatarAlt: "Pamela Marín, corredora de propiedades",
  avatarTitle: "Atención directa con la corredora",
} as const;

export const NAV_LINKS: readonly {
  href: string;
  label: string;
  title: string;
  icon: IconName;
}[] = [
  {
    href: "/#propiedades",
    label: "Propiedades",
    title: "Ir al listado de propiedades disponibles",
    icon: "casa",
  },
  {
    href: "/#nosotros",
    label: "Nosotros",
    title: "Conocer a la corredora",
    icon: "users",
  },
  {
    href: "/#servicios",
    label: "Servicios",
    title: "Ver los servicios de corretaje",
    icon: "handshake",
  },
  {
    href: "/#contacto",
    label: "Contacto",
    title: "Ir a los datos y formulario de contacto",
    icon: "chat",
  },
];

export const LEGAL_LINKS = [
  {
    href: "/privacidad",
    label: "Política de privacidad",
    title: "Cómo tratamos tus datos personales",
  },
  {
    href: "/terminos",
    label: "Términos y condiciones",
    title: "Condiciones de uso de este sitio",
  },
  {
    href: "/cookies",
    label: "Política de cookies",
    title: "Qué almacena este sitio en tu navegador",
  },
] as const;

export function whatsappUrl(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
