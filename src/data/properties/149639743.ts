import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Aviso 149639743 de Chilepropiedades (leido el 28-11-2026). Terreno de 4,84 ha frente a la Laguna Pichihueico, en el
 * sector Quitripulli-Terao, acceso desde la Ruta W-853.
 * https://chilepropiedades.cl/ver-publicacion/venta/chonchi/terreno/w-853/149639743
 * Fotos: public/images/propiedades/149639743 (4, sin repetidas).
 */
export const property149639743 = {
  id: "149639743",
  reference: "149639743",
  propertyTitle: "Terreno de 4,84 hectáreas frente a la Laguna Pichihueico, Chonchi",
  propertyDescription:
    "<p>Terreno de 4,84 hectáreas en el sector Quitripulli–Terao, en la Isla Grande de Chiloé, frente a la Laguna Pichihueico y a unos 17 kilómetros de Chonchi.</p><p>Tiene acceso directo desde la Ruta W-853, camino costero que conecta con Queilén. Su superficie combina bosque nativo en renovación y sectores despejados, con vistas a las lagunas del entorno.</p><ul><li>Vertientes en su interior</li><li>Factibilidad de luz</li><li>Potencial turístico, agrícola o habitacional, sujeto a permisos</li></ul><p>A unos 19 kilómetros están el Mirador Mitológico Trabún y la Playa de Aituy. Hacia Cucao, el Parque Nacional Chiloé y el Muelle de las Almas.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Terreno",
  currencyId: "CLP",
  propertyPrice: 85000000,
  highlighted: false,
  createdAt: "2026-11-19T03:00:00.000Z",
  updatedAt: "2026-12-08T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "48400",
    hectares: 4.84,
    hasElectricity: false,
  },
  attributes: [
    { label: "Venta", value: "Terreno de 4,84 hectáreas" },
    { label: "Precio", value: "Rebajado de $125.000.000 a $85.000.000" },
    { label: "Vista", value: "Lagunas del entorno" },
    { label: "Vertientes", value: "En su interior" },
    { label: "Luz", value: "Factibilidad" },
    { label: "Acceso", value: "Directo desde la Ruta W-853, camino costero" },
    { label: "Bosque", value: "Nativo en renovación y sectores despejados" },
    { label: "Ubicación", value: "Sector Quitripulli–Terao, a unos 17 km de Chonchi" },
    { label: "Comisión", value: "No informada en el aviso" },
  ],
  address: {
    addressPublic: "Quitripulli–Terao, Chonchi",
    country: { id: 1, name: "Chile" },
    city: { id: 10210, name: "Chonchi" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.731895542311605",
    lng: "-73.66828680038454",
  },
  images: propertyPhotos("149639743", 4),
} satisfies PropertyRecordInput;
