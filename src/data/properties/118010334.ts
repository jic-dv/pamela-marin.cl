import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Aviso 118010334 de Chilepropiedades (leido el 28-11-2026). Terreno agricola de 2,5 ha junto a un rio, en el
 * Km 8 de Curaco de Velez. El campo de superficie del aviso dice "25.000.000 m2" (error de carga): se usa 25.000 m2,
 * que coincide con el texto (2,5 ha).
 * https://chilepropiedades.cl/ver-publicacion/venta/curaco-de-velez/terreno-agricola/km-8/118010334
 * Fotos: public/images/propiedades/118010334 (25, sin repetidas).
 */
export const property118010334 = {
  id: "118010334",
  reference: "118010334",
  propertyTitle: "Terreno de 2,5 hectáreas con vertiente y río colindante en Km 8, Curaco de Vélez",
  propertyDescription:
    "<p>Propiedad de 2,5 hectáreas en el Kilómetro 8 del sector de Palqui, comuna de Curaco de Vélez, Isla Quinchao. Combina un entorno natural privilegiado con una conectividad excepcional, ideal para proyectos residenciales o inversión turística.</p><ul><li>Topografía prácticamente plana</li><li>Colinda con un riachuelo, antiguo sector de molino</li><li>Factibilidad de energía eléctrica</li><li>Agua desde el riachuelo o conexión a APR local</li><li>Caminos asfaltados por Palqui y Km 8</li></ul><p>A pocos minutos de la Iglesia de Achao (Patrimonio de la Humanidad), de las ferias costumbristas y de los principales miradores de la Isla Quinchao.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Terreno",
  currencyId: "CLP",
  propertyPrice: 130000000,
  highlighted: false,
  createdAt: "2026-11-22T03:00:00.000Z",
  updatedAt: "2026-11-22T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "25000",
    hectares: 2.5,
    landShape: "Plano",
    hasFlatSurface: true,
    hasElectricity: true,
  },
  attributes: [
    { label: "Venta", value: "Terreno de 2,5 hectáreas" },
    { label: "Agua", value: "Riachuelo colindante o conexión a APR local" },
    { label: "Canal Dalcahue (barcaza)", value: "15 minutos" },
    { label: "Aeropuerto Mocopulli", value: "35 a 40 minutos" },
    { label: "Castro", value: "45 minutos" },
    { label: "Atractivos", value: "Iglesia de Achao, ferias costumbristas y miradores de Quinchao" },
    { label: "Comisión", value: "2% + IVA" },
  ],
  address: {
    addressPublic: "Km 8, sector Palqui",
    country: { id: 1, name: "Chile" },
    city: { id: 10208, name: "Curaco de Vélez" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.43203060422253",
    lng: "-73.54509830474855",
  },
  images: propertyPhotos("118010334", 25),
} satisfies PropertyRecordInput;
