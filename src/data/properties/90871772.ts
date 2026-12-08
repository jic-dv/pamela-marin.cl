import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Aviso 90871772 de Chilepropiedades (leido el 28-11-2026). Tres parcelas agricolas en Putique. Desde el 08-12-2026
 * (pedido del cliente) se publica la de 6.200 m2 a $33.000.000, con luz; las otras dos van como atributos.
 * https://chilepropiedades.cl/ver-publicacion/venta/quinchao/terreno-agricola/putique/90871772
 * Fotos: public/images/propiedades/90871772 (14, sin repetidas).
 */
export const property90871772 = {
  id: "90871772",
  reference: "90871772",
  propertyTitle: "Parcela agrícola de 6.200 m² con vista al mar en Putique, Quinchao",
  propertyDescription:
    "<p>Se venden parcelas agrícolas a dos kilómetros de Achao, en el sector de Putique, con entrada por el camino a Coñab. Terreno con pendiente y semiplano, con vista al mar.</p><ul><li>Luz</li><li>Factibilidad de agua por pozo</li><li>Papeles al día, listos para llegar y transferir</li></ul><p>Gran oportunidad de inversión en la Isla Quinchao.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Terreno",
  currencyId: "CLP",
  propertyPrice: 33000000,
  highlighted: false,
  createdAt: "2026-11-27T03:00:00.000Z",
  updatedAt: "2026-12-08T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "6200",
    landShape: "Semiplano",
    geography: "Costa",
    hasElectricity: true,
  },
  attributes: [
    { label: "Venta", value: "Parcela de 6.200 m²" },
    { label: "Otras parcelas", value: "5.300 m² a $28.000.000 y 8.900 m² a $45.000.000" },
    { label: "Vista", value: "Al mar" },
    { label: "Terreno", value: "Con pendiente y semiplano" },
    { label: "Luz", value: "Sí" },
    { label: "Agua", value: "Factibilidad por pozo" },
    { label: "Hospital de Achao", value: "1.844 metros" },
    { label: "Comisión", value: "2,5%" },
  ],
  address: {
    addressPublic: "Putique, Quinchao",
    country: { id: 1, name: "Chile" },
    city: { id: 10206, name: "Quinchao" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.4861997401755",
    lng: "-73.49060781976891",
  },
  images: propertyPhotos("90871772", 14),
} satisfies PropertyRecordInput;
