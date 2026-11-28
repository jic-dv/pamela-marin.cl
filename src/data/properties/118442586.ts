import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Aviso 118442586 de Chilepropiedades (leido el 28-11-2026). Parcela de un proyecto de conservacion; el aviso
 * indica precio "desde", y se publica el valor de la parcela de 5.000 m2 que figura como precio principal.
 * https://chilepropiedades.cl/ver-publicacion/venta/chonchi/parcela/lago-huillinco/118442586
 * Fotos: public/images/propiedades/118442586 (7, sin repetidas).
 */
export const property118442586 = {
  id: "118442586",
  reference: "118442586",
  propertyTitle: "Parcela de 5.000 m² a orillas del Lago Huillinco, en Chonchi",
  propertyDescription:
    "<p>Vive a orilla del Lago Huillinco, en un proyecto que armoniza el desarrollo inmobiliario con la conservación del entorno. Reserva Martín Pescador es una invitación a proteger el patrimonio natural de Chiloé, rodeado de alta biodiversidad, flora y fauna nativa.</p><ul><li>85% del terreno protegido como bosque nativo permanente</li><li>Máximo 15% del suelo para caminos y construcción</li><li>Vertientes y cursos de agua naturales en la mayoría de los lotes</li></ul><p>Un legado vivo para las próximas generaciones, a orillas del lago más extenso de la isla.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Parcela",
  currencyId: "CLP",
  propertyPrice: 54000000,
  highlighted: false,
  createdAt: "2026-11-28T03:00:00.000Z",
  updatedAt: "2026-11-28T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "5000",
    geography: "Lago",
    hasElectricity: false,
  },
  attributes: [
    { label: "Precio", value: "Desde $54.000.000 (valor publicado de la parcela de 5.000 m²)" },
    { label: "Proyecto", value: "Reserva Martín Pescador: conservación y desarrollo inmobiliario" },
    { label: "Bosque nativo", value: "85% del terreno protegido como bosque nativo permanente" },
    { label: "Restricción", value: "Máximo 15% del suelo para caminos y construcción" },
    { label: "Agua", value: "Vertientes y cursos de agua naturales en la mayoría de los lotes" },
    { label: "Entorno", value: "Orilla del Lago Huillinco, el lago más extenso de la isla" },
    { label: "Comisión", value: "No informada en el aviso" },
  ],
  address: {
    addressPublic: "Lago Huillinco, Chonchi",
    country: { id: 1, name: "Chile" },
    city: { id: 10210, name: "Chonchi" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.67438026902235",
    lng: "-73.98536682128908",
  },
  images: propertyPhotos("118442586", 7),
} satisfies PropertyRecordInput;
