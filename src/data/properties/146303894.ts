import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Aviso 146303894 de Chilepropiedades (leido el 28-11-2026). Terreno de 5.000 m2 a orilla de laguna en Lliuco Montana.
 * https://chilepropiedades.cl/ver-publicacion/venta/quemchi/terreno/quemchi/146303894
 * Fotos: public/images/propiedades/146303894 (22, sin repetidas; precio actualizado a $25.000.000 el 10-12-2026).
 */
export const property146303894 = {
  id: "146303894",
  reference: "146303894",
  propertyTitle: "Terreno de 5.000 m² a orilla de laguna en Lliuco Montaña, Quemchi",
  propertyDescription:
    "<p>Terreno de 5.000 m² a orilla de una laguna, en el sector de Lliuco Montaña, comuna de Quemchi. Un entorno rural tranquilo y rodeado de naturaleza.</p><ul><li>Limpio, despejado y cercado</li><li>Pozo de agua propio</li><li>Factibilidad de electricidad y de agua potable rural (APR)</li><li>A unos 800 metros del camino principal de la Ruta Costera</li><li>Acceso por camino y servidumbre de tránsito inscrita</li></ul><p>Cerca de la Playa de Lliuco, la Capilla de Lliuco, la Isla Aucar y su pasarela, y la Iglesia Patrimonial de Colo.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Terreno",
  currencyId: "CLP",
  propertyPrice: 25000000,
  highlighted: false,
  createdAt: "2026-12-10T03:00:00.000Z",
  updatedAt: "2026-12-10T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "5000",
    hasElectricity: false,
    hasRunningWater: true,
  },
  attributes: [
    { label: "Venta", value: "Terreno de 5.000 m²" },
    { label: "Vista", value: "A orilla de laguna" },
    { label: "Agua", value: "Pozo propio" },
    { label: "Luz y agua", value: "Factibilidad de electricidad y de agua potable rural" },
    { label: "Acceso", value: "Camino y servidumbre de tránsito inscrita; a 800 metros de la Ruta Costera" },
    { label: "Comisión", value: "No informada en el aviso" },
  ],
  address: {
    addressPublic: "Lliuco Montaña, Quemchi",
    country: { id: 1, name: "Chile" },
    city: { id: 10212, name: "Quemchi" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.15045176924414",
    lng: "-73.49304199218751",
  },
  images: propertyPhotos("146303894", 22),
} satisfies PropertyRecordInput;
