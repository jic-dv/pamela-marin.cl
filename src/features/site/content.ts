import type { IconName } from "@/shared/components/ui/Icon";

/**
 * Textos editables del sitio, tomados del sitio actual de la corredora (pamelamarinpropiedades.cl). Mision y vision
 * son borrador y debe validarlas ella antes de publicar.
 */

export const HERO = {
  title: "Propiedades con identidad en",
  highlight: "Chiloé y el sur de Chile",
  intro:
    "Gestión inmobiliaria personalizada para la venta y arriendo de propiedades. Atención cercana y difusión profesional para cada propiedad.",
  cta: "Contáctanos",
  /** Paisaje de Chiloe detras del retrato. Unsplash (licencia libre): foto de Jaume Galofre. */
  backdrop:
    "https://images.unsplash.com/photo-1582043826340-cc181d7aeb48?auto=format&fit=crop&w=1200&h=1400&q=80",
  backdropAlt: "Acantilados verdes junto al mar en Chiloé",
  backdropTitle: "Paisaje costero del sur de Chile",
} as const;

export const FEATURED = {
  label: "Destacadas",
  title: "Descubre nuevas propiedades",
} as const;

export const LISTING = {
  label: "Búsqueda rápida",
  title: "Encuentra propiedades según tu necesidad",
  intro: "Filtra por operación, tipo, ubicación y características.",
} as const;

export const ABOUT = {
  label: "Quiénes somos",
  title: "Gestión inmobiliaria personalizada y cercana",
  lead: "Soy Pamela Marín, y te ayudo a vender, arrendar o encontrar la propiedad que buscas. Trabajo con atención cercana y personalizada.",
  note: "Respuesta ágil y asesoría clara para comprar, vender o arrendar.",
  cta: "Contáctanos",
  whyTitle: "Lo que te entregamos",
} as const;

export const ABOUT_POINTS: readonly {
  icon: IconName;
  title: string;
  text: string;
}[] = [
  {
    icon: "handshake",
    title: "Atención personalizada",
    text: "Te acompaño en cada etapa de la venta, arriendo o búsqueda de tu propiedad, con atención cercana y directa.",
  },
  {
    icon: "pin",
    title: "Cobertura en 3 zonas de Chile",
    text: "Presencia inmobiliaria en distintas zonas de Chile: Chiloé, Concepción y Antofagasta.",
  },
  {
    icon: "megaphone",
    title: "Difusión profesional",
    text: "Publicación en varios portales inmobiliarios y redes sociales, para que tu propiedad llegue a más personas.",
  },
];

export const SERVICES_INTRO = {
  label: "Servicios",
  title: "Nuestros servicios",
  intro:
    "Gestión inmobiliaria personalizada para vender, arrendar y difundir tu propiedad en Chile",
  cta: "Contáctanos",
} as const;

/** `cta` abre WhatsApp con `message` ya escrito. */
export const SERVICES: readonly {
  icon: IconName;
  title: string;
  text: string;
  cta: string;
  message: string;
}[] = [
  {
    icon: "casa",
    title: "Venta de propiedades",
    text: "Gestión integral para la venta de casas, departamentos, terrenos, parcelas y propiedades de inversión, con difusión en portales inmobiliarios y redes sociales.",
    cta: "Quiero vender",
    message: "quiero vender una propiedad.",
  },
  {
    icon: "key",
    title: "Arriendo de propiedades",
    text: "Gestión de arriendo de casas, departamentos y terrenos, apoyando la difusión de la propiedad, búsqueda de potenciales arrendatarios y coordinación de visitas.",
    cta: "Quiero arrendar",
    message: "quiero arrendar una propiedad.",
  },
  {
    icon: "megaphone",
    title: "Gestión y difusión inmobiliaria",
    text: "Promoción de propiedades mediante portales inmobiliarios y redes sociales, ampliando su visibilidad para llegar a potenciales compradores y arrendatarios.",
    cta: "Difunde tu propiedad",
    message: "quiero difundir mi propiedad.",
  },
  {
    icon: "scale",
    title: "Servicios legales",
    text: "Contamos con apoyo de abogado para brindar mayor seguridad y respaldo durante todo el proceso de compraventa de una propiedad.",
    cta: "Consultar servicio",
    message: "quiero consultar por los servicios legales.",
  },
];

/**
 * Tasacion y topografia (servicio nuevo, 2026-12-19). Textos del afiche de la corredora (servicios, experiencia y
 * cobertura por provincias) y de ferko.cl (descripciones). `message` abre WhatsApp ya escrito.
 */
export const VALUATION = {
  label: "Nuevo servicio",
  title: "Tasación y topografía",
  expert: { label: "A cargo de", name: "Fernando Kohle" },
  intro: "Pamela Marín Propiedades suma tasaciones inmobiliarias y servicios de topografía: conoce cuánto vale tu propiedad y mide tu terreno con respaldo técnico.",
  illustration: "Ilustración de un teodolito sobre un trípode que mide un terreno loteado con una casa, junto al mar y los cerros de Chiloé",
  panels: [
    {
      title: "Tasaciones inmobiliarias",
      text: "Valoración según ubicación, estado, superficie y mercado actual. El informe sirve ante bancos, juzgados o instituciones públicas.",
      items: [
        { icon: "casa", label: "Casas y departamentos" },
        { icon: "lote", label: "Terrenos y parcelas" },
        { icon: "local-comercial", label: "Oficinas y locales comerciales" },
        { icon: "industria", label: "Propiedades industriales" },
      ],
      cta: "Solicitar tasación",
      message: "quiero solicitar una tasación.",
    },
    {
      title: "Topografía",
      text: "Medición técnica y planos para conocer las dimensiones, los límites y las condiciones de tu terreno.",
      items: [
        { icon: "medicion", label: "Levantamientos topográficos" },
        { icon: "subdivision", label: "Subdivisión de terrenos" },
        { icon: "map", label: "Planos topográficos" },
        { icon: "deslinde", label: "Deslindes" },
      ],
      cta: "Consultar topografía",
      message: "quiero consultar por un servicio de topografía.",
    },
  ],
  experience: "Más de 10 años de experiencia en tasaciones",
  coverage: {
    title: "Cobertura: Región de Los Lagos",
    lead: "Provincias de",
    areas: ["Llanquihue", "Chiloé", "Osorno", "Palena"],
    note: "y sus respectivas comunas.",
  },
} as const satisfies {
  label: string;
  title: string;
  expert: { label: string; name: string };
  intro: string;
  illustration: string;
  panels: readonly { title: string; text: string; items: readonly { icon: IconName; label: string }[]; cta: string; message: string }[];
  experience: string;
  coverage: { title: string; lead: string; areas: readonly string[]; note: string };
};

/**
 * Equipo tecnico: textos del afiche de la corredora (public/images/staff/staff.webp). En `title` y `services`,
 * `key` marca las palabras que se destacan. La foto sale de `node scripts/make-staff-assets.mjs`.
 */
export const STAFF = {
  label: "Staff",
  title: "Regularización de propiedades",
  place: "En la isla de Chiloé",
  closing: "Gestión técnica con arquitecta de reconocida trayectoria",
  illustration: "Ilustración de una casa de tejuelas junto al agua, con un plano aprobado con sello y las redes de agua potable y alcantarillado bajo el terreno",
  groups: [
    {
      title: "Inmuebles y proyectos",
      items: [
        { icon: "casa", name: "Casas" },
        { icon: "galpon", name: "Galpones" },
        { icon: "local-comercial", name: "Locales comerciales" },
        { icon: "industria", name: "Proyectos industriales" },
      ],
    },
    {
      title: "Subdivisiones y redes",
      items: [
        { icon: "subdivision", name: "Subdivisiones urbanas" },
        { icon: "agua", name: "Agua potable" },
        { icon: "alcantarillado", name: "Alcantarillado" },
      ],
    },
  ],
  cta: "Consultar por regularización",
  message: "quiero consultar por la regularización de una propiedad en Chiloé.",
} as const satisfies {
  label: string;
  title: string;
  place: string;
  closing: string;
  illustration: string;
  groups: readonly { title: string; items: readonly { icon: IconName; name: string }[] }[];
  cta: string;
  message: string;
};

/** Servicio anunciado y aun no disponible: no prometer fechas, precios ni equipos. */
export const DRONE = {
  label: "Próximamente",
  title: "Servicio de drone",
  intro:
    "Pronto podrás mostrar tu propiedad desde el aire, con una vista completa del terreno, sus accesos y su entorno.",
  benefitsLabel: "Qué podrás ver",
  benefits: ["Fotografías aéreas", "Video aéreo", "Terreno y entorno"],
  illustration: "Ilustración de un drone que fotografía una casa desde el aire",
} as const;

export const CONTACT = {
  label: "Contacto",
  title: "Hablemos de tu próxima propiedad",
  intro:
    "¿Quieres vender, arrendar o encontrar una propiedad? Contáctame y conversemos sobre lo que necesitas.",
} as const;

export const FOOTER = {
  cta: "¿Quieres vender o arrendar tu propiedad?",
  ctaText:
    "Publicación en varios portales inmobiliarios y redes sociales, para que tu propiedad llegue a más personas.",
  button: "Contáctanos",
  about:
    "Gestión inmobiliaria personalizada para la venta y arriendo de propiedades en Chile. Atención cercana y difusión profesional para cada propiedad.",
  social: "Revisa nuestras redes sociales",
} as const;

export const PURPOSE = {
  label: "Misión y visión",
  mission: {
    title: "Misión",
    text: "Ayudar a cada persona a comprar, vender o arrendar con información clara, acompañamiento cercano y la ubicación de cada propiedad, para que decida con tranquilidad.",
  },
  vision: {
    title: "Visión",
    text: "Ser una corredora de referencia en las zonas donde trabaja por la transparencia de sus fichas y el trato directo con cada cliente.",
  },
  valuesLabel: "Nuestra experiencia",
  values: ["Gestión ordenada", "Proceso transparente", "Soporte cercano"],
} as const;
