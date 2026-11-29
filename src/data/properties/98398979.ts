import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Aviso 98398979 de Chilepropiedades (leido el 28-11-2026). Terreno en Tolquien, a pasos del aerodromo de Palqui.
 * https://chilepropiedades.cl/ver-publicacion/venta/curaco-de-velez/terreno/ruta-w-579/98398979
 * Fotos: public/images/propiedades/98398979 (36, sin repetidas).
 */
export const property98398979 = {
  id: "98398979",
  reference: "98398979",
  propertyTitle: "Terreno de 8.800 m² a pasos del aeródromo de Palqui, Curaco de Vélez",
  propertyDescription:
    "<p>Terreno de 8.800 m² en Tolquién, comuna de Curaco de Vélez, con acceso directo desde el camino principal W-579, ruta asfaltada, y el camino a Palqui.</p><ul><li>Factibilidad de agua por APR</li><li>Factibilidad de luz</li><li>Entorno natural y tranquilo</li></ul><p>Ideal para desconectarse, para futuros proyectos o para inversión inmobiliaria.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Terreno",
  currencyId: "CLP",
  propertyPrice: 60000000,
  highlighted: false,
  createdAt: "2026-11-22T03:00:00.000Z",
  updatedAt: "2026-11-22T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "8800",
    hasElectricity: false,
  },
  attributes: [
    { label: "Venta", value: "Terreno de 8.800 m²" },
    { label: "Agua", value: "Factibilidad por APR" },
    { label: "Luz", value: "Factibilidad" },
    { label: "Acceso", value: "Camino principal W-579, asfaltado" },
    { label: "Comisión", value: "2,5%" },
  ],
  address: {
    addressPublic: "Tolquién, Curaco de Vélez",
    country: { id: 1, name: "Chile" },
    city: { id: 10208, name: "Curaco de Vélez" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.44487551779417",
    lng: "-73.5277801621343",
  },
  images: propertyPhotos("98398979", 36),
} satisfies PropertyRecordInput;
