import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Ficha 121710849 de Chilepropiedades (aviso de la corredora, leido el 28-11-2026).
 * https://chilepropiedades.cl/ver-publicacion/venta/quinchao/terreno-agricola/conchas-blancas/121710849
 * Fotos: public/images/propiedades/121710849 (24 unicas; se descartaron 2 repetidas de la publicacion).
 */
export const property121710849 = {
  id: "121710849",
  reference: "121710849",
  propertyTitle: "Terreno agrícola de 1 hectárea en Conchas Blancas, con playa y vertiente",
  propertyDescription:
    "<p>Invierta en una de las zonas con mayor valor patrimonial y natural del archipiélago chilote. Se vende una hectárea ideal para desarrollo de ecoturismo, lodge boutique o conservación, en el sector de Playa Conchas Blancas.</p><p>La propiedad combina un entorno de bosque nativo y vertiente propia, con buena conectividad hacia los principales hitos turísticos de la isla. Cuenta con factibilidad técnica inmediata gracias a su empalme de luz instalado, y con acceso privado con portón (exclusivo para vehículos 4x4).</p><ul><li>Orilla de playa</li><li>Vertiente interior con flujo de agua todo el año</li><li>Bosque nativo</li><li>Luz eléctrica instalada, lista para empalmar a construcciones</li><li>Acceso privado con portón, para vehículos 4x4</li></ul><p>A pasos de la propiedad está el conchal arqueológico de Conchas Blancas, con más de 5.500 años de antigüedad. El Mirador Alto La Paloma está a 4 kilómetros.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Terreno",
  currencyId: "CLP",
  propertyPrice: 105000000,
  highlighted: false,
  createdAt: "2026-11-11T03:00:00.000Z",
  updatedAt: "2026-11-11T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "10000",
    hasElectricity: true,
    hasParking: false,
  },
  attributes: [
    { label: "Venta", value: "Terreno completo" },
    { label: "Orilla de playa", value: "Playa Conchas Blancas" },
    { label: "Vertiente", value: "Interior, con flujo de agua todo el año" },
    { label: "Bosque", value: "Nativo" },
    { label: "Luz", value: "Empalme instalado, listo para construcciones" },
    { label: "Acceso", value: "Privado con portón; exclusivo para vehículos 4x4" },
    { label: "Patrimonio", value: "Conchal arqueológico de más de 5.500 años, a pasos" },
    { label: "Aeropuerto Mocopulli", value: "42 minutos" },
    { label: "Castro", value: "49 minutos" },
    { label: "Achao", value: "5 kilómetros" },
    { label: "Mirador Alto La Paloma", value: "4 kilómetros" },
  ],
  address: {
    addressPublic: "Conchas Blancas, Isla Quinchao",
    country: { id: 1, name: "Chile" },
    city: { id: 10206, name: "Quinchao" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.493196600686964",
    lng: "-73.51205348968507",
  },
  images: propertyPhotos("121710849", 24),
} satisfies PropertyRecordInput;
