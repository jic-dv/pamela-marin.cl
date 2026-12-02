import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Aviso 151134624 de Chilepropiedades (aviso de la corredora, leido el 01-12-2026). Publicado como "Terreno Agricola";
 * el cliente pidio dejarlo con el tipo "Agricola". El aviso no trae mapa ni coordenadas: la ubicacion es aproximada
 * (Villa Quinchao, isla Quinchao, cerca de los hitos que menciona). El titulo del aviso dice "5 Has", pero la superficie
 * y la descripcion dicen 2,5 ha (25.000 m2): se publica 2,5 ha.
 * https://chilepropiedades.cl/ver-publicacion/venta/quinchao/terreno-agricola/estero-quinchao/151134624
 * Fotos: public/images/propiedades/151134624 (10).
 */
export const property151134624 = {
  id: "151134624",
  reference: "151134624",
  propertyTitle: "Terreno agrícola de 2,5 hectáreas con vista al mar y la cordillera en Estero de Quinchao",
  propertyDescription:
    "<p>Terreno de 2,5 hectáreas en el sector Estero de Quinchao, en la isla Quinchao, con vista al mar, a la cordillera y a las islas interiores de Chiloé.</p><p>Tiene sectores de lomaje y de pendiente, una oportunidad de inversión para un proyecto arquitectónico, por ejemplo una vivienda sobre pilotes. Todo proyecto queda sujeto a estudios técnicos, a la normativa y a los permisos correspondientes.</p><ul><li>Superficie de 2,5 hectáreas (25.000 m²)</li><li>Agua de una vertiente dentro del terreno</li><li>Factibilidad de electricidad</li><li>Vista al mar, a la cordillera y a las islas interiores</li></ul><p>Cerca están el Humedal de Quinchao y la Iglesia Nuestra Señora de Gracia de Villa Quinchao. En Achao se pueden visitar la Iglesia Santa María de Loreto y la costanera.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Agrícola",
  currencyId: "CLP",
  propertyPrice: 46000000,
  highlighted: false,
  createdAt: "2026-12-01T03:00:00.000Z",
  updatedAt: "2026-12-01T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "25000",
  },
  attributes: [
    { label: "Venta", value: "Terreno completo" },
    { label: "Agua", value: "Vertiente dentro del terreno" },
    { label: "Electricidad", value: "Factibilidad" },
    { label: "Terreno", value: "Con sectores de lomaje y pendiente" },
    { label: "Vista", value: "Mar, cordillera e islas interiores" },
    { label: "Proyecto", value: "Oportunidad para un proyecto arquitectónico, sujeto a estudios técnicos, normativa y permisos" },
    { label: "Cerca", value: "Humedal de Quinchao e Iglesia Nuestra Señora de Gracia de Villa Quinchao" },
    { label: "En Achao", value: "Iglesia Santa María de Loreto y costanera" },
  ],
  address: {
    addressPublic: "Estero de Quinchao, Isla Quinchao",
    country: { id: 1, name: "Chile" },
    city: { id: 10206, name: "Quinchao" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.535976",
    lng: "-73.4269749",
  },
  images: propertyPhotos("151134624", 10),
} satisfies PropertyRecordInput;
