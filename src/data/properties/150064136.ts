import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Aviso 150064136 de Chilepropiedades (leido el 28-11-2026). Fundo ganadero de 340 ha en Puerto Octay, a unos 12 km
 * del lago Llanquihue. El aviso no trae ubicacion en el mapa: la coordenada es el centro de Puerto Octay, una
 * UBICACION APROXIMADA que hay que reemplazar por la real cuando se tenga.
 * El campo de superficie del aviso dice 340.000 m2; 340 ha son 3.400.000 m2, y se usa 340 ha.
 * https://chilepropiedades.cl/ver-publicacion/venta/puerto-octay/terreno-agricola/lago-llanquihue/150064136
 * Fotos: public/images/propiedades/150064136 (16, sin repetidas).
 */
export const property150064136 = {
  id: "150064136",
  reference: "150064136",
  propertyTitle: "Fundo ganadero de 340 hectáreas cerca de Puerto Octay",
  propertyDescription:
    "<p>Fundo ganadero de 340 hectáreas en la comuna de Puerto Octay, en un entorno rural de gran belleza y con excelentes accesos. Está a unos 12 kilómetros del lago Llanquihue.</p><ul><li>Cerca de 300 hectáreas de praderas aptas para ganadería</li><li>Cerca de 2.500 metros de orilla de río</li><li>Campo luminoso</li><li>Casa para cuidador y bodega</li><li>Electricidad</li><li>Agua de pozo para la casa del cuidador</li></ul><p>No cuenta con otras construcciones.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Terreno",
  currencyId: "CLP",
  propertyPrice: 4420000000,
  highlighted: false,
  createdAt: "2026-11-22T03:00:00.000Z",
  updatedAt: "2026-11-22T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "3400000",
    hectares: 340,
    hasElectricity: true,
    hasRunningWater: true,
  },
  attributes: [
    { label: "Venta", value: "Fundo completo de 340 hectáreas; $13.000.000 por hectárea" },
    { label: "Praderas", value: "Cerca de 300 hectáreas aptas para ganadería" },
    { label: "Río", value: "Cerca de 2.500 metros de orilla" },
    { label: "Construcciones", value: "Casa para cuidador y bodega" },
    { label: "Agua", value: "Pozo, para la casa del cuidador" },
    { label: "Lago Llanquihue", value: "A unos 12 kilómetros" },
    { label: "Ubicación", value: "Aproximada en el centro de Puerto Octay; pendiente de confirmar" },
    { label: "Comisión", value: "No informada en el aviso" },
  ],
  address: {
    addressPublic: "Puerto Octay",
    country: { id: 1, name: "Chile" },
    city: { id: 10214, name: "Puerto Octay" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-40.9733",
    lng: "-72.8925",
  },
  images: propertyPhotos("150064136", 16),
} satisfies PropertyRecordInput;
