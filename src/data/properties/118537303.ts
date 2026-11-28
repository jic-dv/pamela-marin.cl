import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Aviso 118537303 de Chilepropiedades (leido el 28-11-2026).
 * https://chilepropiedades.cl/ver-publicacion/venta/dalcahue/terreno/quetalco/118537303
 * Fotos: public/images/propiedades/118537303 (12, sin repetidas).
 */
export const property118537303 = {
  id: "118537303",
  reference: "118537303",
  propertyTitle: "Terreno de 4 hectáreas en Quetalco, Dalcahue, con vista al mar",
  propertyDescription:
    "<p>Se vende paño de 4 hectáreas ubicado en el estratégico sector de Quetalco. La propiedad destaca por su entorno natural y su alta plusvalía en la Isla Grande de Chiloé. Su ubicación ofrece un escenario ideal para proyectos de inversión turística o de conservación, en una zona de alta demanda.</p><ul><li>Factibilidad de luz y agua (APR)</li><li>Vista al mar, la cordillera y las islas interiores</li><li>Rol propio y documentación al día</li><li>Acceso directo desde las vías principales del sector</li></ul><p>Ubicado a solo 25 minutos del Aeropuerto Mocopulli, a distancia acotada de los centros urbanos y de servicios de Dalcahue y Castro. Cerca de las cascadas Tocoihue.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Terreno",
  currencyId: "CLP",
  propertyPrice: 89990000,
  highlighted: false,
  createdAt: "2026-11-05T03:00:00.000Z",
  updatedAt: "2026-11-05T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "40000",
    hectares: 4,
    hasElectricity: false,
  },
  attributes: [
    { label: "Venta", value: "Paño de 4 hectáreas" },
    { label: "Servicios", value: "Factibilidad de luz y agua (APR)" },
    { label: "Vista", value: "Al mar, la cordillera y las islas interiores" },
    { label: "Condición legal", value: "Rol propio, documentación al día" },
    { label: "Aeropuerto Mocopulli", value: "25 minutos" },
    { label: "Atractivos", value: "Cascadas Tocoihue, a poca distancia" },
    { label: "Comisión", value: "No informada en el aviso" },
  ],
  address: {
    addressPublic: "Quetalco, Dalcahue",
    country: { id: 1, name: "Chile" },
    city: { id: 10209, name: "Dalcahue" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.331413902577125",
    lng: "-73.55998992919923",
  },
  images: propertyPhotos("118537303", 12),
} satisfies PropertyRecordInput;
