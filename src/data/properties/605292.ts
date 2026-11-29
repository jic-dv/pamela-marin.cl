import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Ficha KP605292. Origen: sitio de la corredora en KiteProp (leida el 28-11-2026). El origen la clasifica como
 * "Sitios"; el cliente pidio publicarla con el tipo propio "Isla" (29-11-2026).
 * https://pamelamarin58.kitepropcrm.com/site/properties/605292/isla-en-venta-chiloe-imelev
 */
export const property605292 = {
  id: "605292",
  reference: "KP605292",
  propertyTitle: "Isla Imelev con faro, 32 hectáreas en el archipiélago de Chiloé",
  propertyDescription:
    "<p>Hay lugares a los que se llega navegando. Isla Imelev invita a descubrir uno de ellos, entre los canales interiores de Chiloé, donde el paisaje se abre al mar y las islas vecinas acompañan cada recorrido.</p><p>Ubicada en la comuna de Castro, Región de Los Lagos, esta propiedad de aproximadamente 32 hectáreas combina praderas abiertas, vegetación nativa y un borde costero con playas y acantilados.</p><p>La llegada por embarcación permite apreciar su silueta y descubrir los distintos sectores de su costa. Al desembarcar, recorrer el terreno ofrece una perspectiva más cercana de su geografía, sus espacios abiertos y sus vistas hacia el archipiélago.</p><p>En la isla existe un faro de señalización marítima, reconocible por su torre blanca con una franja roja. Su presencia forma parte de la navegación del sector y aporta un carácter singular al entorno.</p><p>En sus orillas también se describen bancos naturales de mariscos, vinculados a la tradición marítima de Chiloé.</p><ul><li>Superficie aproximada de 32 hectáreas, equivalente a 320.000 m²</li><li>Praderas y sectores de vegetación nativa</li><li>Borde costero con playas y acantilados</li><li>Faro de señalización marítima</li><li>Acceso por embarcación</li></ul><p>La navegación y el desembarco requieren coordinación previa, considerando el punto de salida, la embarcación, las mareas y las condiciones del mar.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Isla",
  currencyId: "UF",
  propertyPrice: 47000,
  highlighted: true,
  createdAt: "2026-11-05T13:19:32.000Z",
  updatedAt: "2026-11-05T13:19:32.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "320000",
    hectares: 32,
    geography: "Isla",
    landShape: "Mixto",
    hasElectricity: false,
  },
  attributes: [
    { label: "Venta", value: "Isla completa" },
    { label: "Acceso", value: "Por embarcación; coordinar salida, embarcación, mareas y condiciones del mar" },
    { label: "Faro", value: "De señalización marítima, torre blanca con franja roja" },
    { label: "Costa", value: "Playas y acantilados; bancos naturales de mariscos" },
    { label: "Vegetación", value: "Praderas y vegetación nativa" },
    { label: "Referencia", value: "A unos 4 km de Chequián (extremo sur de Isla Quinchao) y unos 30 km de Castro" },
    { label: "Comisión", value: "2,5%" },
  ],
  address: {
    addressPublic: "Isla Imelev",
    country: { id: 1, name: "Chile" },
    city: { id: 10205, name: "Castro" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.6158333",
    lng: "-73.4061111",
  },
  images: propertyPhotos("605292", 7),
} satisfies PropertyRecordInput;
