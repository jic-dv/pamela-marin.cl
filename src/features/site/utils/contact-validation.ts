export const CONTACT_TOPICS = ["Quiero comprar", "Quiero vender", "Busco o ofrezco un arriendo", "Tengo una consulta"] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export type ContactValues = { name: string; phone: string; topic: ContactTopic; message: string };
export type ContactErrors = Partial<Record<"name" | "phone" | "message", string>>;

export const MESSAGE_MAX = 500;

/** Mensajes sugeridos por tema: al elegir uno se completa el campo "Mensaje", que luego se puede editar. */
export const MESSAGE_SUGGESTIONS: Record<ContactTopic, readonly string[]> = {
  "Quiero comprar": [
    "Busco una casa de 3 dormitorios con patio. ¿Qué opciones tienen?",
    "Me interesa una propiedad que vi en el sitio y quiero agendar una visita.",
    "Quiero saber qué propiedades tienen hasta UF 6.000.",
  ],
  "Quiero vender": [
    "Quiero vender mi casa y saber en cuánto publicarla.",
    "Tengo una parcela para vender y quiero conocer el proceso.",
    "¿Qué necesito para publicar mi propiedad con ustedes?",
  ],
  "Busco o ofrezco un arriendo": [
    "Busco un departamento en arriendo de 2 dormitorios.",
    "Quiero dar en arriendo mi propiedad y que ustedes la administren.",
  ],
  "Tengo una consulta": [
    "¿Trabajan en mi comuna? Me gustaría coordinar una llamada.",
    "Quiero entender los pasos de la promesa y la escritura.",
  ],
};

/**
 * Reglas de validacion por campo, sin Zod en el cliente. Las usa react-hook-form (`validate`) y los tests.
 * El mensaje no se guarda ni se envia a un servidor propio: se arma un enlace de WhatsApp, por lo que no hay
 * superficie de servidor que proteger aqui. Devuelven el texto del error o undefined si el valor es valido.
 */
export function validateName(value: string): string | undefined {
  const name = value.trim();
  if (name.length < 2) return "Escribe tu nombre. Ejemplo: Carla Soto.";
  if (name.length > 80) return "Usa un nombre de hasta 80 caracteres.";
  return undefined;
}

/** Digitos del telefono sin el codigo de pais: un numero chileno tiene 9 (movil 9XXXXXXXX, fijo 2XXXXXXXX, etc.). */
export function phoneDigits(value: string): string {
  const digits = value.replace(/\D/g, "");
  return digits.length === 11 && digits.startsWith("56") ? digits.slice(2) : digits;
}

export function validatePhone(value: string): string | undefined {
  if (/[^\d\s+()-]/.test(value)) return "Usa solo números, espacios y el signo +. Ejemplo: +56 9 1234 5678.";
  const digits = phoneDigits(value);
  if (digits.length !== 9 || digits.startsWith("0")) return "Escribe tu teléfono con 9 dígitos. Ejemplo: +56 9 1234 5678.";
  return undefined;
}

/** +56 9 1234 5678 (movil) o +56 2 2345 6789 (fijo). Solo para el texto del mensaje. */
export function formatPhone(value: string): string {
  const d = phoneDigits(value);
  return `+56 ${d.slice(0, 1)} ${d.slice(1, 5)} ${d.slice(5)}`;
}

export function validateMessage(value: string): string | undefined {
  const message = value.trim();
  if (message.length < 10) return "Cuéntanos qué necesitas en al menos 10 caracteres. Ejemplo: busco una parcela cerca de Frutillar.";
  if (message.length > MESSAGE_MAX) return `Resume tu mensaje en hasta ${MESSAGE_MAX} caracteres.`;
  return undefined;
}

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  const name = validateName(values.name);
  const phone = validatePhone(values.phone);
  const message = validateMessage(values.message);
  if (name) errors.name = name;
  if (phone) errors.phone = phone;
  if (message) errors.message = message;
  return errors;
}

export function buildContactMessage(values: ContactValues, agentName: string): string {
  return `Hola ${agentName}, soy ${values.name.trim()} (${formatPhone(values.phone)}). ${values.topic}. ${values.message.trim()}`;
}
