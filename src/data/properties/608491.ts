import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Ficha KP608491. Origen: sitio de la corredora en KiteProp (leida el 28-11-2026).
 * https://pamelamarin58.kitepropcrm.com/site/properties/608491/se-vende-complejo-turistico-y-residencia-curaco-de-velez
 */
export const property608491 = {
  id: "608491",
  reference: "KP608491",
  propertyTitle: "Complejo turístico y residencia en Changüitad",
  propertyDescription:
    "<p>Una propuesta especial en el corazón de Chiloé: un complejo turístico equipado y una amplia residencia, en un entorno tranquilo con vista al mar y a aproximadamente 1,5 km del centro de Curaco de Vélez.</p><p>El conjunto contempla dos terrenos de 5.000 m² cada uno, con cerca de 10.000 m² en total.</p><ul><li>4 cabañas y 3 domos completamente equipados</li><li>Tinaja y sauna</li><li>Mobiliario completo incluido en la venta del complejo</li><li>Agua potable y electricidad de red</li></ul><p>Residencia principal: casa de dos pisos de aproximadamente 275 m², con 5 dormitorios y 3 baños, balcón con vista a la bahía, aire acondicionado, bodega y quincho. Terreno de 5.000 m² con topografía suave y vista al mar.</p><p>Una oportunidad para quienes buscan desarrollar una propuesta turística y residencial en Chiloé, con espacios de alojamiento, equipamiento y una residencia propia, a corta distancia de los servicios de Curaco de Vélez.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Negocio turístico",
  currencyId: "UF",
  propertyPrice: 18400,
  highlighted: true,
  createdAt: "2026-11-13T20:58:12.000Z",
  updatedAt: "2026-11-13T20:58:12.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "10000",
    constructedSurface: "275",
    numberOfFloors: "2",
    bedrooms: "5",
    bathrooms: "3",
    numberOfParkingSpaces: "5",
    hasParking: true,
    hasRunningWater: true,
    hasElectricity: true,
  },
  attributes: [
    { label: "Venta", value: "Conjunta: complejo turístico y residencia" },
    { label: "Alojamiento", value: "4 cabañas y 3 domos completamente equipados" },
    { label: "Servicios", value: "Tinaja y sauna" },
    { label: "Mobiliario", value: "Completo, incluido en la venta del complejo" },
    { label: "Residencia", value: "Balcón con vista a la bahía, aire acondicionado, bodega y quincho" },
    { label: "Vista", value: "Al mar, desde el terreno y la residencia" },
    { label: "Topografía", value: "Suave" },
    { label: "Ubicación", value: "A unos 1,5 km del centro de Curaco de Vélez" },
    { label: "Comisión", value: "2,5%" },
  ],
  address: {
    addressPublic: "Changüitad, Curaco de Vélez",
    country: { id: 1, name: "Chile" },
    city: { id: 10204, name: "Curaco de Vélez" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.4061884",
    lng: "-73.6345412",
  },
  images: propertyPhotos("608491", 24),
} satisfies PropertyRecordInput;
