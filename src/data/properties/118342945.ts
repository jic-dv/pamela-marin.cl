import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Aviso 118342945 de Chilepropiedades (leido el 28-11-2026). Parcela del sector Miradores de Rilan; el aviso dice
 * "desde 0,5 ha" y "desde 36 millones", y se publica el valor de la parcela de 5.000 m2 que figura como precio principal.
 * https://chilepropiedades.cl/ver-publicacion/venta/castro/parcela/rilan/118342945
 * Fotos: public/images/propiedades/118342945 (9, sin repetidas).
 */
export const property118342945 = {
  id: "118342945",
  reference: "118342945",
  propertyTitle: "Parcela de 5.000 m² con vista al fiordo en Miradores de Rilán, Castro",
  propertyDescription:
    "<p>Parcelas con vista al fiordo en el exclusivo sector de Miradores de Rilán, en la Isla Grande de Chiloé. Un entorno de paz y belleza natural, con prados verdes, aire puro y amaneceres únicos.</p><ul><li>Superficie desde 0,5 hectáreas (5.000 m²)</li><li>Listas para construir</li><li>Con luz, agua y rol propio</li></ul><p>Un equilibrio entre la tranquilidad del campo y la conectividad con Castro.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Parcela",
  currencyId: "CLP",
  propertyPrice: 36600000,
  highlighted: false,
  createdAt: "2026-11-28T03:00:00.000Z",
  updatedAt: "2026-11-28T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "5000",
    hasElectricity: true,
    hasRunningWater: true,
  },
  attributes: [
    { label: "Precio", value: "Desde $36.600.000 (parcela de 5.000 m²); tamaños desde 0,5 ha" },
    { label: "Vista", value: "Al fiordo de Castro" },
    { label: "Entorno", value: "Prados verdes y amaneceres" },
    { label: "Servicios", value: "Luz, agua y rol propio" },
    { label: "Comisión", value: "No informada en el aviso" },
  ],
  address: {
    addressPublic: "Miradores de Rilán, Castro",
    country: { id: 1, name: "Chile" },
    city: { id: 10211, name: "Castro" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.52752086552198",
    lng: "-73.76907348632814",
  },
  images: propertyPhotos("118342945", 9),
} satisfies PropertyRecordInput;
