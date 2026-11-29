import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Aviso 126452352 de Chilepropiedades (leido el 28-11-2026). Terreno de 5.000 m2 en la parcelacion N°99 de Quemchi,
 * con arboles nativos, luz frente al terreno y agua por pozo.
 * https://chilepropiedades.cl/ver-publicacion/venta/quemchi/terreno/quemchi/126452352
 * Fotos: public/images/propiedades/126452352 (13, sin repetidas).
 */
export const property126452352 = {
  id: "126452352",
  reference: "126452352",
  propertyTitle: "Terreno de 5.000 m² en parcelación N°99, Quemchi",
  propertyDescription:
    "<p>Terreno de 5.000 m² en un entorno natural de la comuna de Quemchi, en la parcelación N°99. Ideal para inversión o para desarrollar un proyecto de segunda vivienda.</p><ul><li>Árboles nativos</li><li>Factibilidad de electricidad, con luz disponible frente al terreno</li><li>Agua por pozo</li><li>Caminos compactados</li></ul><p>A 20 minutos de la Ruta 5 Sur, 30 minutos de Ancud, 1 hora del Aeropuerto Mocopulli y 1 hora 10 minutos de Castro. Cerca de la Isla Aucar, uno de los principales atractivos turísticos de Chiloé.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Terreno",
  currencyId: "CLP",
  propertyPrice: 12500000,
  highlighted: false,
  createdAt: "2026-11-27T03:00:00.000Z",
  updatedAt: "2026-11-27T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "5000",
    hasElectricity: true,
    hasRunningWater: true,
  },
  attributes: [
    { label: "Venta", value: "Terreno de 5.000 m²" },
    { label: "Parcelación", value: "N°99" },
    { label: "Vegetación", value: "Árboles nativos" },
    { label: "Luz", value: "Disponible frente al terreno" },
    { label: "Agua", value: "Por pozo" },
    { label: "Ruta 5 Sur", value: "20 minutos" },
    { label: "Ancud", value: "30 minutos" },
    { label: "Aeropuerto Mocopulli", value: "1 hora" },
    { label: "Castro", value: "1 hora 10 minutos" },
    { label: "Atractivo", value: "Isla Aucar, a poca distancia" },
    { label: "Comisión", value: "No informada en el aviso" },
  ],
  address: {
    addressPublic: "Quemchi",
    country: { id: 1, name: "Chile" },
    city: { id: 10212, name: "Quemchi" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.13802814001555",
    lng: "-73.48608970642091",
  },
  images: propertyPhotos("126452352", 13),
} satisfies PropertyRecordInput;
