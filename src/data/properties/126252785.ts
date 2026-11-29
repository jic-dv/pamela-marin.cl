import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Aviso 126252785 de Chilepropiedades (leido el 28-11-2026). Complejo de 4 cabanas equipadas en Quiquel, con terreno
 * de 5.000 m2. El encabezado dice $149.000.000, la descripcion "precio rebajado $149.990.000" y "precio anterior
 * $160.000.000": se publica el del encabezado, por confirmar. Las construcciones no estan regularizadas.
 * https://chilepropiedades.cl/ver-publicacion/venta/dalcahue/terreno/ruta-w-397/126252785
 * Fotos: public/images/propiedades/126252785 (32, sin repetidas).
 */
export const property126252785 = {
  id: "126252785",
  reference: "126252785",
  propertyTitle: "Complejo de 4 cabañas equipadas en Quiquel, Dalcahue, con terreno de 5.000 m²",
  propertyDescription:
    "<p>Complejo de 4 cabañas equipadas en el sector de Quiquel, comuna de Dalcahue. Ideal para inversión turística o para un negocio de arriendos de corta y larga estadía, y listo para seguir operando.</p><ul><li>Terreno de 5.000 m² con rol propio</li><li>Cabaña principal de 70 m² con 2 dormitorios, living, comedor y cocina</li><li>Tres cabañas de 30 a 36 m² con 1 o 2 dormitorios cada una</li><li>Bodega de 120 m² y bodega para leña</li><li>Agua por vertiente, sin pago de agua</li><li>Vista al entorno natural característico de Chiloé</li><li>Se vende con equipamiento completo</li></ul><p>Las construcciones no se encuentran regularizadas.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Negocio turístico",
  currencyId: "CLP",
  propertyPrice: 149000000,
  highlighted: false,
  createdAt: "2026-11-27T03:00:00.000Z",
  updatedAt: "2026-11-27T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "5000",
    numberOfFloors: "1",
    bedrooms: "7",
    bathrooms: "4",
    hasElectricity: false,
    hasRunningWater: true,
  },
  attributes: [
    { label: "Venta", value: "Complejo con equipamiento completo" },
    { label: "Precio", value: "$149.000.000 en el encabezado; la descripción dice rebajado a $149.990.000 y antes $160.000.000 (por confirmar)" },
    { label: "Regularización", value: "Las construcciones no se encuentran regularizadas" },
    { label: "Cabañas", value: "Principal de 70 m²; tres de 30 a 36 m²" },
    { label: "Bodegas", value: "Bodega de 120 m² y bodega para leña" },
    { label: "Agua", value: "Por vertiente, sin pago de agua" },
    { label: "Aeropuerto Mocopulli", value: "15 minutos" },
    { label: "Centro de Dalcahue", value: "10 minutos" },
    { label: "Castro", value: "20 minutos" },
    { label: "Comisión", value: "No informada en el aviso" },
  ],
  address: {
    addressPublic: "Quiquel, Dalcahue",
    country: { id: 1, name: "Chile" },
    city: { id: 10209, name: "Dalcahue" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.3532042",
    lng: "-73.5858657",
  },
  images: propertyPhotos("126252785", 32),
} satisfies PropertyRecordInput;
