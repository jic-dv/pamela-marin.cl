import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Aviso 152341134 de Chilepropiedades (aviso de la corredora, leido el 10-12-2026). Casa en una hectarea en Aucar,
 * Quemchi. El aviso no trae mapa ni coordenadas: la ubicacion es aproximada (caserio de Aucar segun OpenStreetMap).
 * El aviso informa 3 estacionamientos en el recuadro pero no los menciona en el texto, y no indica antiguedad ni
 * numero de pisos.
 * https://chilepropiedades.cl/ver-publicacion/venta/quemchi/casa/aucar/152341134
 * Fotos: public/images/propiedades/152341134 (34, sin repetidas).
 */
export const property152341134 = {
  id: "152341134",
  reference: "152341134",
  propertyTitle: "Casa con vista al mar y a la Isla Aucar en una hectárea, Quemchi",
  propertyDescription:
    "<p>Casa con vista panorámica al mar y a la Isla Aucar, en Quemchi, Chiloé, sobre una propiedad de una hectárea.</p><ul><li>150 m² construidos, con 5 dormitorios y 1 baño</li><li>Vigas de mañío a la vista</li><li>Muebles de cocina de alerce y mañío</li><li>Bodega de 80 m² y leñera</li><li>Agua de APR y de vertiente natural</li><li>Portón eléctrico y sistema de cámaras</li></ul><p>Quemchi, la comuna de los mil paisajes, ofrece la pasarela de madera hacia la Isla Aucar, su iglesia, un parque botánico y un humedal para la observación de aves.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Casa",
  currencyId: "CLP",
  propertyPrice: 255000000,
  highlighted: false,
  createdAt: "2026-12-10T03:00:00.000Z",
  updatedAt: "2026-12-10T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "10000",
    constructedSurface: "150",
    bedrooms: "5",
    bathrooms: "1",
    numberOfParkingSpaces: "3",
    hasParking: true,
    hasVisitorParking: true,
    hasDiningRoom: true,
    hasGreenAreas: true,
    hasRunningWater: true,
  },
  attributes: [
    { label: "Venta", value: "Casa con una hectárea de terreno" },
    { label: "Vista", value: "Panorámica al mar y a la Isla Aucar" },
    { label: "Agua", value: "APR y vertiente natural" },
    { label: "Interior", value: "Vigas de mañío a la vista, muebles de cocina de alerce y mañío, comedor de diario" },
    { label: "Pisos", value: "Flotante, madera y cerámico" },
    { label: "Bodega", value: "De 80 m², y leñera" },
    { label: "Exterior", value: "Antejardín, jardín posterior y estacionamiento de visitas" },
    { label: "Seguridad", value: "Portón eléctrico y sistema de cámaras" },
    { label: "Cerca", value: "Pasarela de madera a la Isla Aucar, iglesia y parque botánico de Quemchi; humedal con observación de aves" },
  ],
  address: {
    addressPublic: "Aucar, Quemchi",
    country: { id: 1, name: "Chile" },
    city: { id: 10212, name: "Quemchi" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.1686502",
    lng: "-73.4838276",
  },
  images: propertyPhotos("152341134", 34),
} satisfies PropertyRecordInput;
