import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Aviso 116880396 de Chilepropiedades (leido el 28-11-2026). Mismo terreno de media hectarea con luz y agua
 * instaladas que KP560122 (KiteProp), publicado tambien aqui. Se crea como ficha aparte porque la corredora lo pidio
 * asi. El aviso menciona un segundo lote de media hectarea a $30.000.000 por pozo, con humedal dentro del predio.
 * https://chilepropiedades.cl/ver-publicacion/venta/curaco-de-velez/terreno/km-8/116880396
 * Fotos: public/images/propiedades/116880396 (25, sin repetidas).
 */
export const property116880396 = {
  id: "116880396",
  reference: "116880396",
  // Mismo terreno que KP560122: Google indexa esa ficha (canonica) y esta queda visible en el sitio.
  duplicateOf: "560122",
  propertyTitle: "Media hectárea con luz y agua instaladas en Km 8, Curaco de Vélez",
  propertyDescription:
    "<p>Se vende media hectárea de terreno con conectividad privilegiada y servicios básicos, lista para habitar o desarrollar proyecto.</p><ul><li>Superficie de media hectárea (5.000 m²)</li><li>Luz y agua instaladas</li><li>Incluye un fogón</li><li>A solo 100 metros de la ruta principal, con acceso directo por calle pavimentada</li></ul><p>Ubicación estratégica que combina la tranquilidad del campo con un acceso rápido y cómodo durante todo el año.</p><p>Al lado hay otra media hectárea a $30.000.000, con factibilidad de luz y agua por pozo. Dentro de ese terreno hay un humedal.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Terreno",
  currencyId: "CLP",
  propertyPrice: 35000000,
  highlighted: false,
  createdAt: "2026-11-14T03:00:00.000Z",
  updatedAt: "2026-11-14T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "5000",
    hasElectricity: true,
    hasRunningWater: true,
  },
  attributes: [
    { label: "Venta", value: "Media hectárea con luz y agua instaladas" },
    { label: "Otro lote", value: "Media hectárea a $30.000.000, con factibilidad de luz y agua por pozo; humedal dentro del predio" },
    { label: "Construcción", value: "Incluye un fogón" },
    { label: "Acceso", value: "A 100 metros de la ruta principal, por calle pavimentada" },
    { label: "Comisión", value: "2%" },
  ],
  address: {
    addressPublic: "Km 8, Curaco de Vélez",
    country: { id: 1, name: "Chile" },
    city: { id: 10208, name: "Curaco de Vélez" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.43776077397655",
    lng: "-73.5666847229004",
  },
  images: propertyPhotos("116880396", 25),
} satisfies PropertyRecordInput;
