import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Aviso 112316980 de Chilepropiedades (leido el 28-11-2026). Campo de conservacion de 435 ha con bosque nativo,
 * cerca de una central hidroelectrica. Precio de 2.000.000 por hectarea, que coincide con el total.
 * https://chilepropiedades.cl/ver-publicacion/venta/chonchi/terreno-agricola/alcaldeo-de-rauco/112316980
 * Fotos: public/images/propiedades/112316980 (27, sin repetidas).
 */
export const property112316980 = {
  id: "112316980",
  reference: "112316980",
  propertyTitle: "Campo de conservación de 435 hectáreas en Alcaldeo de Rauco, Chonchi",
  propertyDescription:
    "<p>Campo agrícola de 435 hectáreas en el sector de Alcaldeo de Rauco, comuna de Chonchi, en la Isla Grande de Chiloé. Ideal para un proyecto de conservación, con bosque nativo de canelo, luma y coihue, y acceso a recursos hídricos cercanos a ríos.</p><ul><li>Terreno con pendiente y privilegiada vista</li><li>Bosque nativo con especies emblemáticas de la zona</li><li>Cerca de ríos que garantizan el acceso a agua</li><li>Ubicado al lado de una central hidroeléctrica</li></ul><p>Una oportunidad única en el sur de Chile, en la cordillera de Piuchén.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Terreno",
  currencyId: "CLP",
  propertyPrice: 870000000,
  highlighted: false,
  createdAt: "2026-11-20T03:00:00.000Z",
  updatedAt: "2026-11-20T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "4350000",
    hectares: 435,
    landShape: "Mixto",
    geography: "Bosque",
    hasElectricity: false,
  },
  attributes: [
    { label: "Venta", value: "Campo completo de 435 hectáreas" },
    { label: "Valor por hectárea", value: "$2.000.000" },
    { label: "Bosque nativo", value: "Canelo, luma y coihue" },
    { label: "Agua", value: "Cerca de ríos" },
    { label: "Entorno", value: "Al lado de una central hidroeléctrica" },
    { label: "Comisión", value: "No informada en el aviso" },
  ],
  address: {
    addressPublic: "Alcaldeo de Rauco, Chonchi",
    country: { id: 1, name: "Chile" },
    city: { id: 10210, name: "Chonchi" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.62698508410293",
    lng: "-73.94242024285256",
  },
  images: propertyPhotos("112316980", 27),
} satisfies PropertyRecordInput;
