import { SITE } from "@/shared/constants/site";

export type LegalSection = { heading: string; paragraphs?: string[]; items?: string[] };
export type LegalDocument = { slug: "privacidad" | "terminos" | "cookies"; title: string; description: string; version: string; updatedAt: string; sections: LegalSection[] };

/**
 * Mientras sea true, cada documento muestra un aviso de borrador. Poner en false solo cuando un abogado
 * haya revisado los textos y se hayan completado los datos marcados como "por completar".
 */
export const LEGAL_IS_DRAFT = true;

const RESPONSABLE = `${SITE.agent}, que opera ${SITE.name} desde ${SITE.address.street}, ${SITE.address.city}, Región de ${SITE.address.region}. [Por completar antes de publicar: nombre completo, RUT y domicilio legal del responsable.]`;

/**
 * Fuentes de las referencias legales (revisadas el 29-11-2026): texto de la Ley 21.719 en el Diario Oficial del
 * 13-12-2024 (derechos en los articulos 4 a 11, bases en 12 y 13, informacion minima en 14 ter, incidentes en 14 sexies),
 * articulos 12 y 16 de la Ley 19.628 en leychile.cl, y la Ley 21.855 (Diario Oficial del 23-11-2026, segun prensa
 * juridica), que fija el 15-10-2027 como inicio de la Ley 21.719.
 */
export const PRIVACY: LegalDocument = {
  slug: "privacidad",
  title: "Política de privacidad",
  description: "Qué datos personales te pedimos en el formulario y al contactarnos, para qué los usamos, con quién se comparten y cómo ejercer tus derechos.",
  version: "0.3",
  updatedAt: "2026-11-29",
  sections: [
    {
      heading: "Responsable de tus datos",
      paragraphs: [
        RESPONSABLE,
        `Para cualquier consulta o solicitud sobre tus datos personales escribe a ${SITE.email}.`,
        "Esta política cubre este sitio y los contactos que llegan desde él.",
      ],
    },
    {
      heading: "Ley que protege tus datos",
      paragraphs: [
        "En Chile rige hoy la Ley 19.628, sobre protección de la vida privada. La Ley 21.719 la reforma, amplía tus derechos y crea la Agencia de Protección de Datos Personales; según la Ley 21.855, publicada el 23 de noviembre de 2026, comienza a regir el 15 de octubre de 2027.",
        "Esta política explica el tratamiento actual y adelanta la información que exigirá la nueva ley.",
      ],
    },
    {
      heading: "Datos que te pedimos y para qué los usamos",
      paragraphs: ["El formulario de contacto pide solo lo necesario para responderte. Los cuatro datos se usan para armar tu consulta:"],
      items: [
        "Nombre: para saber quién consulta y dirigirnos a ti.",
        "Teléfono (9 dígitos, Chile): para responderte y coordinar una llamada o una visita.",
        "Motivo (comprar, vender, arriendo o consulta): para orientar la respuesta.",
        "Mensaje (hasta 500 caracteres): para entender qué buscas u ofreces.",
        "Si nos escribes o llamas directamente (WhatsApp, teléfono, correo o redes sociales): tu número, correo o usuario y lo que decidas contarnos, para atender esa consulta.",
      ],
    },
    {
      heading: "Usos de tus datos",
      paragraphs: ["Usamos tus datos únicamente para:"],
      items: [
        "Responder tu consulta.",
        "Coordinar llamadas y visitas a propiedades.",
        "Gestionar la compra, venta o arriendo que nos pidas.",
        "Cumplir las obligaciones legales que correspondan a esa gestión.",
      ],
    },
    {
      heading: "Lo que no hacemos con tus datos",
      items: [
        "No los vendemos ni los cedemos a terceros para publicidad.",
        "No te enviamos publicidad que no hayas pedido.",
        "No creamos perfiles ni tomamos decisiones automatizadas sobre ti.",
        "No los obtenemos de otras fuentes por medio de este sitio: los entregas tú.",
        "Si tu consulta requiere que participe otra persona, como una corredora aliada, te lo diremos y pediremos tu autorización antes de entregarle tus datos.",
        "Si una gestión necesita más datos (por ejemplo, para una promesa o un contrato), te diremos antes cuáles son y para qué.",
      ],
    },
    {
      heading: "Cómo funciona el formulario",
      paragraphs: [
        "Este sitio no tiene base de datos ni guarda lo que escribes. Al presionar Enviar por WhatsApp se abre WhatsApp en otra pestaña o en la aplicación: tu nombre, teléfono, motivo y mensaje viajan en ese enlace a WhatsApp (Meta), y tú decides si envías el mensaje a la corredora.",
        "No incluyas en el mensaje RUT, claves, datos bancarios ni datos sensibles, como los de salud: no los necesitamos para responderte.",
      ],
    },
    {
      heading: "Datos técnicos al navegar",
      items: [
        "Registros del alojamiento: el proveedor puede registrar tu dirección IP, el navegador y las páginas solicitadas, por seguridad y funcionamiento.",
        "Mapa: al llegar al mapa de una propiedad o elegir la vista de mapa, tu navegador pide las imágenes del mapa a OpenStreetMap (y a OpenTopoMap si activas la capa Relieve), que reciben tu dirección IP y los datos técnicos del navegador.",
        "No usamos cookies, analítica ni publicidad. El detalle está en la Política de cookies.",
      ],
    },
    {
      heading: "Base legal",
      items: [
        "Tu consentimiento: al enviar el formulario o escribirnos autorizas que usemos esos datos para responderte. Puedes retirarlo cuando quieras, sin efecto sobre lo ya realizado.",
        "Tu solicitud de gestionar una compra, venta o arriendo: los pasos previos a un contrato y su cumplimiento.",
        "Interés legítimo: mostrar en un mapa dónde está cada propiedad y mantener el sitio seguro y disponible.",
        "Obligaciones legales, cuando una norma exija tratar o conservar un dato.",
      ],
    },
    {
      heading: "Con quién se comparten y transferencias internacionales",
      items: [
        "WhatsApp (Meta Platforms): recibe los datos del formulario al abrirse el enlace y las conversaciones que mantengas por esa vía.",
        "Google (Gmail): procesa los correos que envíes a la dirección de contacto.",
        "Vercel Inc. (Estados Unidos): aloja el sitio. Las páginas se generan en servidores de São Paulo, Brasil, y se distribuyen desde su red en distintos países.",
        "OpenStreetMap Foundation y OpenTopoMap: entregan las imágenes del mapa.",
        "Google Maps y redes sociales: solo si sigues sus enlaces; desde ahí rigen sus propias condiciones.",
        "Autoridades y tribunales, cuando una ley o una orden lo exija.",
      ],
      paragraphs: ["Varios de estos proveedores tratan datos fuera de Chile, en países que pueden tener un nivel de protección distinto. Cada uno aplica sus propias condiciones y política de privacidad."],
    },
    {
      heading: "Cuánto tiempo se conservan",
      paragraphs: [
        "El sitio no conserva formularios ni mensajes. Las conversaciones, correos y datos de contacto que recibe la corredora se guardan mientras sean necesarios para responder tu consulta o completar la gestión, y por los plazos que exija la ley; después se eliminan. Puedes pedir que se eliminen antes cuando no exista un motivo legal para conservarlos.",
        "[Por completar antes de publicar: plazo máximo de conservación de las consultas.]",
        "Los registros técnicos se conservan según la política del proveedor de alojamiento.",
      ],
    },
    {
      heading: "Seguridad",
      paragraphs: ["El sitio se sirve cifrado (HTTPS), aplica cabeceras de seguridad que restringen la carga de código de terceros, no tiene cuentas de usuario ni base de datos y pide la menor cantidad posible de datos. Ningún sistema es infalible: si detectas un problema, avísanos al correo de contacto."],
    },
    {
      heading: "Menores de edad",
      paragraphs: ["El formulario está pensado para personas adultas. Si tienes menos de 14 años, pide a tu madre, padre o representante legal que escriba por ti."],
    },
    {
      heading: "Tus derechos hoy (Ley 19.628)",
      paragraphs: [
        "Puedes pedir gratis información sobre tus datos (cuáles son, de dónde vienen, para qué se guardan y a quién se comunican), su modificación si son erróneos o incompletos, y su eliminación o bloqueo en los casos que fija la ley, por ejemplo si los entregaste voluntariamente y ya no quieres seguir en el registro.",
        "La ley da dos días hábiles para pronunciarse sobre tu solicitud. Si no hay respuesta o se rechaza, puedes recurrir al juez de letras en lo civil del domicilio del responsable.",
      ],
    },
    {
      heading: "Tus derechos con la Ley 21.719 (desde el 15 de octubre de 2027)",
      items: [
        "Acceso: saber si tratamos tus datos y obtenerlos.",
        "Rectificación: corregir datos inexactos, desactualizados o incompletos.",
        "Supresión: pedir que se eliminen en los casos que fija la ley, por ejemplo si ya no son necesarios o retiras tu consentimiento.",
        "Oposición: pedir que no se usen para un tratamiento determinado, incluido el marketing directo.",
        "Portabilidad: recibir una copia en un formato de uso común, cuando el tratamiento sea automatizado y se base en tu consentimiento.",
        "Bloqueo: suspender temporalmente el uso de tus datos mientras se resuelve una solicitud de rectificación, supresión u oposición.",
      ],
      paragraphs: ["Se responderá dentro de 30 días corridos, prorrogables una sola vez por hasta 30 días; el bloqueo se resuelve en 2 días hábiles. Rectificación, supresión y oposición son gratuitas, y el acceso también al menos una vez por trimestre. Si se rechaza tu solicitud o no hay respuesta en plazo, podrás reclamar ante la Agencia de Protección de Datos Personales dentro de 30 días hábiles."],
    },
    {
      heading: "Cómo ejercer tus derechos",
      paragraphs: [`Envía un correo a ${SITE.email} indicando tu nombre, un medio para responderte, qué derecho ejerces y sobre qué datos. Para proteger tu información podemos pedirte que confirmes tu identidad.`],
    },
    {
      heading: "Incidentes de seguridad",
      paragraphs: ["Con la Ley 21.719, un incidente que afecte datos personales y suponga un riesgo razonable para las personas se informará sin dilaciones indebidas a la Agencia, y también a las personas afectadas cuando la ley lo exija, como ocurre con datos sensibles, de menores de 14 años o económicos."],
    },
    { heading: "Cambios en esta política", paragraphs: ["Publicaremos aquí cualquier cambio, con su fecha y versión. Si el cambio es sustancial, lo destacaremos en el sitio."] },
  ],
};

export const TERMS: LegalDocument = {
  slug: "terminos",
  title: "Términos y condiciones",
  description: "Condiciones de uso de este sitio de propiedades: información publicada, formulario de contacto, protección de datos personales y ley aplicable.",
  version: "0.3",
  updatedAt: "2026-11-29",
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
    {
      heading: "Formulario y contacto",
      paragraphs: ["El formulario abre WhatsApp con tu consulta; enviarla no crea un contrato, una reserva ni un encargo de corretaje. Al usar el formulario o escribirnos te comprometes a:"],
      items: [
        "Entregar datos verdaderos y un teléfono que te pertenezca o que tengas autorización para usar.",
        "No enviar datos de otras personas sin su autorización.",
        "No incluir RUT, claves, datos bancarios ni datos sensibles en el mensaje.",
        "No enviar publicidad, mensajes ofensivos ni contenido ilícito.",
      ],
    },
    {
      heading: "Protección de tus datos personales",
      paragraphs: [
        "Los datos que entregas (nombre, teléfono, motivo y mensaje) se usan solo para responder tu consulta, coordinar visitas y realizar la gestión que pidas. No se venden ni se usan para publicidad que no hayas pedido.",
        "El tratamiento se rige por la Ley 19.628 y, desde el 15 de octubre de 2027, por las reformas de la Ley 21.719. La Política de privacidad, enlazada al pie de cada página, detalla las finalidades, los destinatarios, los plazos y la forma de ejercer tus derechos.",
      ],
    },
    { heading: "Propiedad intelectual", paragraphs: ["Los textos, el diseño y la marca del sitio pertenecen a su titular. Las fotografías y descripciones de cada propiedad corresponden a sus propietarios o a quienes las produjeron y se muestran con su autorización."] },
    { heading: "Limitación de responsabilidad", paragraphs: ["No garantizamos que el sitio esté libre de errores o interrupciones. No respondemos por decisiones tomadas sin confirmar la información con la corredora, ni por el contenido de sitios de terceros enlazados, como WhatsApp, OpenStreetMap o Google Maps. Nada de lo anterior limita los derechos que te reconoce la ley, incluidos los de protección al consumidor y de datos personales."] },
    { heading: "Modificaciones", paragraphs: ["Podemos actualizar estos términos. La versión vigente es la publicada en esta página, con su fecha."] },
    { heading: "Ley aplicable", paragraphs: ["Estos términos se rigen por la ley chilena. Cualquier controversia se someterá a los tribunales ordinarios de justicia de Chile. [Por completar antes de publicar: ciudad y comuna de jurisdicción.]"] },
  ],
};

export const COOKIES: LegalDocument = {
  slug: "cookies",
  title: "Política de cookies",
  description: "Este sitio no usa cookies de analítica ni publicidad. Qué se guarda en tu navegador y qué servicios de terceros contactas al mostrar el mapa.",
  version: "0.3",
  updatedAt: "2026-11-29",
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
    { heading: "Tus datos personales", paragraphs: ["Los datos que escribes en el formulario no se guardan en tu navegador ni en este sitio. Para qué se usan y cómo ejercer tus derechos se explica en la Política de privacidad."] },
    { heading: "Si esto cambia", paragraphs: ["Si en el futuro se incorporan analítica u otras herramientas, se pedirá tu consentimiento previo, por categoría, y esta política se actualizará antes de activarlas. Rechazar será tan fácil como aceptar."] },
  ],
};
