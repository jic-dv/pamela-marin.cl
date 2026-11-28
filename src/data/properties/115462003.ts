import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Aviso 115462003 de Chilepropiedades (leido el 28-11-2026). Terreno cercado y limpio a pasos de la playa y del
 * humedal de Chullec, a 5 minutos de Achao. Solo al contado.
 * https://chilepropiedades.cl/ver-publicacion/venta/curaco-de-velez/terreno/chullec/115462003
 * Fotos: public/images/propiedades/115462003 (33, sin repetidas).
 */
export const property115462003 = {
  id: "115462003",
  reference: "115462003",
  propertyTitle: "Terreno de 5.000 m² a pasos de la playa y del humedal de Chullec, Isla Quinchao",
  propertyDescription:
    "<p>Oportunidad de inversión en Chullec, Isla Quinchao, a 5 minutos de Achao. Terreno de 5.000 m², ideal para construir la casa de tus sueños o desarrollar un emprendimiento turístico.</p><ul><li>Terreno cercado y limpio</li><li>Factibilidad de luz</li><li>Agua por pozo</li><li>A pasos de la playa y del humedal</li></ul><p>Venta solo al contado.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Terreno",
  currencyId: "CLP",
  propertyPrice: 30000000,
  highlighted: false,
  createdAt: "2026-11-22T03:00:00.000Z",
  updatedAt: "2026-11-22T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "5000",
    hasElectricity: false,
  },
  attributes: [
    { label: "Venta", value: "Solo al contado" },
    { label: "Luz", value: "Factibilidad de conexión" },
    { label: "Agua", value: "Por pozo" },
    { label: "Terreno", value: "Cercado y limpio" },
    { label: "Ubicación", value: "A 5 minutos de Achao; a pasos de la playa y del humedal de Chullec" },
    { label: "Supermercado cercano", value: "Brinn Market, Achao, a 506 metros" },
    { label: "Comisión", value: "2%" },
  ],
  address: {
    addressPublic: "Chullec, Isla Quinchao",
    country: { id: 1, name: "Chile" },
    city: { id: 10208, name: "Curaco de Vélez" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.4681137401356",
    lng: "-73.52312564849855",
  },
  images: propertyPhotos("115462003", 33),
} satisfies PropertyRecordInput;
