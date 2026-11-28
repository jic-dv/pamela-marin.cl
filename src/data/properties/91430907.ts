import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Ficha 91430907 de Chilepropiedades (aviso de la corredora, leido el 28-11-2026).
 * https://chilepropiedades.cl/ver-publicacion/venta/curaco-de-velez/casa/la-planchada/91430907
 * Fotos: public/images/propiedades/91430907 (37, sin repetidas).
 */
export const property91430907 = {
  id: "91430907",
  reference: "91430907",
  propertyTitle: "Casa amoblada de 60 m² en La Planchada, Curaco de Vélez",
  propertyDescription:
    "<p>Encantadora casa amoblada en venta en Curaco de Vélez, comuna tranquila y pintoresca conocida por su belleza natural y ambiente acogedor. Tiene 60 m² de construcción en un terreno de 6.600 m², con 2 habitaciones y 1 baño, en Camino La Planchada.</p><p>Equipada con cocina, comedor, sala de estar y patio. Tiene piso flotante en la sala de estar, cerámica en el baño y la cocina, dormitorios alfombrados y calefacción a leña.</p><ul><li>Cocina a gas, lavaplatos, calefón y mueble de cocina</li><li>Rack de TV, cama de 2 plazas casi nueva, cama de plaza y media y una cómoda antigua</li><li>Comedor en regular estado (falta tapizar)</li><li>Estanque para acumular aguas lluvias y bomba para el agua; en comité de agua potable</li></ul><p>Ideal para quienes buscan un hogar acogedor en un entorno apacible y natural, a 1.485 metros del Liceo Alfredo del Carmen Barría Oyarzún.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Casa",
  currencyId: "CLP",
  propertyPrice: 100000000,
  highlighted: false,
  createdAt: "2026-11-11T03:00:00.000Z",
  updatedAt: "2026-11-11T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "6600",
    constructedSurface: "60",
    numberOfFloors: "1",
    bedrooms: "2",
    bathrooms: "1",
    numberOfParkingSpaces: "2",
    yearOfConstruction: 2021,
    typeOfHeating: "Leña",
    hasHeating: true,
    hasParking: true,
    hasKitchen: true,
    hasDiningRoom: true,
    hasLivingRoom: true,
  },
  attributes: [
    { label: "Venta", value: "Casa amoblada" },
    { label: "Mobiliario", value: "Incluye cocina, comedor, sala de estar, rack de TV y camas" },
    { label: "Pisos", value: "Flotante en la sala de estar; cerámica en baño y cocina; alfombra en dormitorios" },
    { label: "Agua", value: "Estanque para aguas lluvias y bomba; en comité de agua potable" },
    { label: "Colegio cercano", value: "Liceo Alfredo del Carmen Barría Oyarzún, a 1.485 metros" },
    { label: "Comisión", value: "2% + IVA" },
  ],
  address: {
    addressPublic: "La Planchada, Curaco de Vélez",
    country: { id: 1, name: "Chile" },
    city: { id: 10208, name: "Curaco de Vélez" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.448299005608575",
    lng: "-73.59690378174973",
  },
  images: propertyPhotos("91430907", 37),
} satisfies PropertyRecordInput;
