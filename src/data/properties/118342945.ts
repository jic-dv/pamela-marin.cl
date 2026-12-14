import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Aviso 118342945 de Chilepropiedades (releido el 13-12-2026). Parcelas del sector Miradores de Rilan. El precio
 * publicado, $51.850.000, es el de la parcela 7 (0,84 ha; el aviso dice 8.400 m2). Por confirmar: el texto dice
 * "desde 51 millones" pero la parcela 6 figura en $39.000.000, y "desde 0,71 ha" corresponde a una parcela vendida.
 * https://chilepropiedades.cl/ver-publicacion/venta/castro/parcela/rilan/118342945
 * Fotos: public/images/propiedades/118342945 (9, sin repetidas).
 */
export const property118342945 = {
  id: "118342945",
  reference: "118342945",
  propertyTitle: "Parcelas con vista al fiordo de Castro, Rilán",
  propertyDescription:
    "<p>Tu refugio soñado en Chiloé: parcelas con vista al fiordo de Castro en el exclusivo sector de Miradores de Rilán, en la Isla Grande. Un entorno de paz y belleza natural, con prados verdes, aire puro y amaneceres únicos.</p><ul><li>Superficie desde 0,71 hectáreas (7.100 m²)</li><li>Listas para construir</li><li>Con luz, agua y rol propio</li></ul><p>Un equilibrio entre la tranquilidad del campo y la conectividad con Castro. Desde $51.850.000.</p><p>Parcelas:</p><ul><li>Parcela 1: 0,94 ha, sitio común</li><li>Parcela 2: 0,71 ha, vendida</li><li>Parcela 3: 0,98 ha, de $110.000.000 a $82.500.000 (25% de descuento)</li><li>Parcela 4: 0,73 ha, de $120.000.000 a $90.000.000 (25% de descuento)</li><li>Parcela 5: 0,94 ha, de $73.000.000 a $58.400.000 (20% de descuento)</li><li>Parcela 6: 0,86 ha, de $65.000.000 a $39.000.000 (40% de descuento)</li><li>Parcela 7: 0,84 ha, de $61.000.000 a $51.850.000 (15% de descuento)</li></ul>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Parcela",
  currencyId: "CLP",
  propertyPrice: 51850000,
  highlighted: false,
  createdAt: "2026-11-28T03:00:00.000Z",
  updatedAt: "2026-12-13T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "8400",
    hasElectricity: true,
    hasRunningWater: true,
  },
  attributes: [
    { label: "Precio", value: "$51.850.000 (parcela 7, de 0,84 ha); parcelas desde 0,71 ha" },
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
