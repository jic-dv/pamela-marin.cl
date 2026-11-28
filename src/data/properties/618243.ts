import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Ficha KP618243. Origen: sitio de la corredora en KiteProp (leida el 28-11-2026).
 * https://pamelamarin58.kitepropcrm.com/site/properties/618243/933-has-vista-panoramica-la-canal-dalcahue-chiloe
 */
export const property618243 = {
  id: "618243",
  reference: "KP618243",
  propertyTitle: "9,33 hectáreas con vista panorámica al Canal Dalcahue",
  propertyDescription:
    "<p>Se vende propiedad de 9,33 hectáreas en Diañ, Isla Quinchao, en un entorno natural y tranquilo, con vista panorámica al Canal Dalcahue y a las islas del archipiélago.</p><p>El terreno presenta pendiente y cuenta con distintos puntos desde donde apreciar el paisaje. Dispone de agua proveniente de vertientes y factibilidad de electricidad fuera de la propiedad. Por su superficie y entorno, ofrece espacio para proyectar un lugar de descanso o una iniciativa turística, sujeto a las condiciones y permisos correspondientes.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Campo",
  currencyId: "CLP",
  propertyPrice: 300000000,
  highlighted: true,
  createdAt: "2026-11-27T18:53:30.000Z",
  updatedAt: "2026-11-27T18:53:30.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: { surface: "93300", hectares: 9.33 },
  attributes: [
    { label: "Agua", value: "Vertientes" },
    { label: "Electricidad", value: "Factibilidad fuera de la propiedad" },
    { label: "Terreno", value: "Con pendiente" },
    { label: "Vista", value: "Panorámica al Canal Dalcahue" },
    { label: "Comisión", value: "2,5%" },
  ],
  address: {
    addressPublic: "Diañ, Isla Quinchao",
    country: { id: 1, name: "Chile" },
    city: { id: 10204, name: "Curaco de Vélez" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.398685493339",
    lng: "-73.572071069181",
  },
  images: propertyPhotos("618243", 24),
} satisfies PropertyRecordInput;
