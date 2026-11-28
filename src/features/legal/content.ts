import { SITE } from "@/shared/constants/site";

export type LegalSection = { heading: string; paragraphs?: string[]; items?: string[] };
export type LegalDocument = { slug: "privacidad" | "terminos" | "cookies"; title: string; description: string; version: string; updatedAt: string; sections: LegalSection[] };

/**
 * Mientras sea true, cada documento muestra un aviso de borrador. Poner en false solo cuando un abogado
 * haya revisado los textos y se hayan completado los datos marcados como "por completar".
 */
export const LEGAL_IS_DRAFT = true;

const RESPONSABLE = `${SITE.agent}, que opera ${SITE.name} desde ${SITE.address.street}, ${SITE.address.city}, Región de ${SITE.address.region}. [Por completar antes de publicar: RUT y domicilio legal del responsable.]`;

export const PRIVACY: LegalDocument = {
  slug: "privacidad",
  title: "Política de privacidad",
  description: "Qué datos personales trata este sitio, para qué, con quién se comparten y cómo ejercer tus derechos de acceso, rectificación, cancelación, oposición y portabilidad.",
  version: "0.2",
  updatedAt: "2026-11-27",
  sections: [
    { heading: "Responsable del tratamiento", paragraphs: [RESPONSABLE, `Contacto para temas de datos personales: ${SITE.email}.`] },
    {
      heading: "Qué datos tratamos y para qué",
      paragraphs: ["Este sitio recoge la menor cantidad de datos posible. No tiene cuentas de usuario, no usa analítica ni publicidad y no guarda formularios."],
      items: [
        "Formulario de contacto: el nombre, el teléfono, el motivo y el mensaje que escribes se usan solo para armar un mensaje de WhatsApp que tú envías. El sitio no los almacena ni los envía a un servidor propio.",
        "Mapa: al llegar a la sección del mapa de una propiedad (o al elegir la vista de mapa), tu navegador pide los mosaicos a OpenStreetMap (y a OpenTopoMap si activas la capa Relieve). Esos servicios reciben tu dirección IP y los datos técnicos de tu navegador.",
        "Registros técnicos: el proveedor de alojamiento del sitio puede registrar tu dirección IP y datos del navegador por razones de seguridad y funcionamiento.",
      ],
    },
    {
      heading: "Base legal",
      paragraphs: ["El tratamiento del mensaje de contacto se basa en tu solicitud: tú decides escribir y enviar el mensaje. La carga del mapa se basa en el interés legítimo de mostrar dónde está cada propiedad. Los registros técnicos se basan en el interés legítimo de mantener el sitio seguro y disponible."],
    },
    {
      heading: "Con quién se comparten",
      items: [
        "WhatsApp (Meta Platforms): recibe el mensaje que envías por esa vía, bajo sus propias condiciones y política de privacidad.",
        "OpenStreetMap Foundation y OpenTopoMap: sirven los mosaicos del mapa cuando se muestra.",
        "Vercel Inc. (Estados Unidos), proveedor de alojamiento del sitio: las páginas se generan en servidores de São Paulo, Brasil, y se distribuyen desde su red en distintos países.",
      ],
      paragraphs: ["Algunos de estos proveedores están fuera de Chile, por lo que puede haber transferencia internacional de datos."],
    },
    { heading: "Cuánto tiempo se conservan", paragraphs: ["El sitio no conserva mensajes ni formularios. Los registros técnicos del proveedor de alojamiento se conservan según la política de ese proveedor. Lo que envías por WhatsApp queda en esa plataforma y en el teléfono de la corredora hasta que lo elimine."] },
    {
      heading: "Tus derechos",
      paragraphs: [`Puedes pedir acceso, rectificación, supresión u oposición al tratamiento de tus datos, y portabilidad cuando corresponda, escribiendo a ${SITE.email}. Responderemos dentro de los plazos que fija la ley. Si no estás conforme con la respuesta, puedes reclamar ante la Agencia de Protección de Datos Personales.`],
    },
    { heading: "Brechas de seguridad", paragraphs: ["Si ocurre un incidente que afecte datos personales, lo notificaremos a la autoridad y a las personas afectadas en los plazos que exige la Ley 21.719."] },
    { heading: "Cambios en esta política", paragraphs: ["Publicaremos aquí cualquier cambio, con su fecha y versión. Si el cambio es sustancial, lo destacaremos en el sitio."] },
  ],
};

export const TERMS: LegalDocument = {
  slug: "terminos",
  title: "Términos y condiciones",
  description: "Condiciones de uso de este sitio de corretaje de propiedades: alcance de la información publicada, propiedad intelectual, responsabilidad y ley aplicable.",
  version: "0.2",
  updatedAt: "2026-11-27",
  sections: [
    { heading: "Objeto del sitio", paragraphs: [`${SITE.name} publica propiedades en venta y arriendo y permite contactar a la corredora. El sitio es informativo: no permite comprar, reservar ni pagar en línea.`] },
    {
      heading: "Información de las propiedades",
      paragraphs: [
        "Las fichas se elaboran con datos entregados por los propietarios y pueden cambiar sin aviso. Precio, superficie, servicios, deslindes y disponibilidad deben confirmarse con la corredora antes de tomar una decisión.",
        "Las fichas son una invitación a conversar y no constituyen una oferta vinculante. La ubicación en el mapa y los equivalentes entre pesos y UF son referenciales: se calculan con la UF del día según una API pública de divisas (ExchangeRate-API, exchangerate-api.com, con mindicador.cl como respaldo).",
      ],
    },
    { heading: "Uso del sitio", paragraphs: ["Puedes navegar y usar el sitio para fines personales. No puedes copiar de forma masiva su contenido, interferir con su funcionamiento ni usarlo para fines ilícitos."] },
    { heading: "Propiedad intelectual", paragraphs: ["Los textos, el diseño y la marca del sitio pertenecen a su titular. Las fotografías y descripciones de cada propiedad corresponden a sus propietarios o a quienes las produjeron y se muestran con su autorización."] },
    { heading: "Limitación de responsabilidad", paragraphs: ["No garantizamos que el sitio esté libre de errores o interrupciones. No respondemos por decisiones tomadas sin confirmar la información con la corredora, ni por el contenido de sitios de terceros enlazados, como WhatsApp, OpenStreetMap o Google Maps."] },
    { heading: "Modificaciones", paragraphs: ["Podemos actualizar estos términos. La versión vigente es la publicada en esta página, con su fecha."] },
    { heading: "Ley aplicable", paragraphs: ["Estos términos se rigen por la ley chilena. Cualquier controversia se someterá a los tribunales ordinarios de justicia de Chile. [Por completar antes de publicar: ciudad y comuna de jurisdicción.]"] },
  ],
};

export const COOKIES: LegalDocument = {
  slug: "cookies",
  title: "Política de cookies",
  description: "Este sitio no usa cookies de analítica ni publicidad. Aquí explicamos qué almacena en tu navegador y qué servicios de terceros contactas al mostrar el mapa.",
  version: "0.2",
  updatedAt: "2026-11-27",
  sections: [
    { heading: "Cookies y almacenamiento local", paragraphs: ["Este sitio no instala cookies propias ni de terceros, y no usa almacenamiento local (localStorage, sessionStorage o IndexedDB) para analítica, publicidad ni seguimiento."] },
    {
      heading: "Servicios de terceros que contactas al usar el mapa",
      paragraphs: ["El mapa de cada propiedad se muestra al llegar a esa parte de la página. En ese momento tu navegador solicita mosaicos de imagen a estos servicios:"],
      items: [
        "OpenStreetMap (tile.openstreetmap.org): capa Calles. Recibe tu dirección IP y los datos técnicos de tu navegador.",
        "OpenTopoMap (tile.opentopomap.org): capa Relieve, solo si la activas desde el control del mapa.",
      ],
    },
    { heading: "Cómo evitarlo", paragraphs: ["Puedes bloquear los dominios tile.openstreetmap.org y tile.opentopomap.org en tu navegador o con un bloqueador de contenido; el resto del sitio sigue funcionando. Cada ficha incluye además un enlace para abrir la ubicación en otra aplicación de mapas."] },
    { heading: "Si esto cambia", paragraphs: ["Si en el futuro se incorporan analítica u otras herramientas, se pedirá tu consentimiento previo, por categoría, y esta política se actualizará antes de activarlas. Rechazar será tan fácil como aceptar."] },
  ],
};
