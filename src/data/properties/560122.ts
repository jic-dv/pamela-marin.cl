import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Ficha KP560122. Origen: sitio de la corredora en KiteProp (leida el 28-11-2026).
 * Reservada desde el 30-11-2026 (aviso del cliente); para liberarla, volver a { id: "4", name: "Activa" }.
 * https://pamelamarin58.kitepropcrm.com/site/properties/560122/oportunidad-luz-y-agua-instaladas-km-8-curaco-de-velez
 */
export const property560122 = {
  id: "560122",
  reference: "KP560122",
  propertyTitle: "Media hectárea con luz y agua instaladas en Km 8, Curaco de Vélez",
  propertyDescription:
    "<p>Se vende media hectárea de terreno con conectividad privilegiada y servicios básicos, lista para habitar o desarrollar proyecto.</p><ul><li>Superficie de media hectárea (5.000 m²)</li><li>Luz y agua instaladas</li><li>Incluye un fogón</li><li>A solo 100 metros de la ruta principal, con acceso directo por calle pavimentada</li></ul><p>Ubicación estratégica que combina la tranquilidad del campo con un acceso rápido y cómodo durante todo el año.</p><p>Son dos terrenos por separado: además, media hectárea a $30.000.000 con factibilidad de luz y agua por pozo.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Terreno",
  currencyId: "CLP",
  propertyPrice: 35000000,
  highlighted: false,
  createdAt: "2026-08-30T22:56:08.000Z",
  updatedAt: "2026-08-30T22:56:08.000Z",
  propertyStatus: { id: "reservada", name: "Reservada" },
  characteristics: {
    surface: "5000",
    hasElectricity: true,
    hasRunningWater: true,
    isUrbanized: false,
  },
  attributes: [
    { label: "Venta", value: "Media hectárea con luz y agua instaladas" },
    { label: "Otro lote", value: "Media hectárea a $30.000.000, con factibilidad de luz y agua por pozo; se vende por separado" },
    { label: "Construcción", value: "Incluye un fogón" },
    { label: "Acceso", value: "A 100 metros de la ruta principal, por calle pavimentada" },
    { label: "Comisión", value: "2%" },
  ],
  address: {
    addressPublic: "Km 8, sector Tolquién",
    country: { id: 1, name: "Chile" },
    city: { id: 10208, name: "Curaco de Vélez" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.437210335287",
    lng: "-73.566640754696",
  },
  images: propertyPhotos("560122", 23),
} satisfies PropertyRecordInput;
