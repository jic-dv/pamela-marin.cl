import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Ficha KP624867. Origen: sitio de la corredora en KiteProp (leida el 14-12-2026). El origen la clasifica como
 * "Campos y predios agricolas" y el texto la describe como terreno: se publica como "Terreno". La ubicacion es la
 * del mapa del origen, confirmada por el cliente.
 * https://pamelamarin58.kitepropcrm.com/site/properties/624867/terreno-6000-m2-curaco-de-velez-isla-quinchao-chiloe
 * Fotos: public/images/propiedades/624867 (18, sin repetidas).
 */
export const property624867 = {
  id: "624867",
  reference: "KP624867",
  propertyTitle: "Terreno de 6.000 m² en Curaco de Vélez, Isla Quinchao",
  propertyDescription:
    "<p>Terreno de 6.000 m² a pocos pasos del centro de Curaco de Vélez y cerca del estadio, con fácil acceso a los servicios de la comuna y la amplitud y tranquilidad de un entorno rural.</p><ul><li>Cierre perimetral</li><li>Electricidad instalada</li><li>Agua de regadío instalada</li><li>Bodega</li><li>Factibilidad de agua potable rural (APR): posibilidad de conexión, no está instalada</li></ul><p>Una alternativa para invertir o desarrollar un proyecto propio, sujeto a las condiciones y permisos que correspondan.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Terreno",
  currencyId: "CLP",
  propertyPrice: 45000000,
  highlighted: false,
  createdAt: "2026-12-14T03:00:00.000Z",
  updatedAt: "2026-12-14T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "6000",
    hasElectricity: true,
  },
  attributes: [
    { label: "Venta", value: "Terreno de 6.000 m²" },
    { label: "Cierre", value: "Cierre perimetral" },
    { label: "Luz", value: "Electricidad instalada" },
    { label: "Agua", value: "De regadío instalada; factibilidad de agua potable rural (APR)" },
    { label: "Bodega", value: "Sí" },
    { label: "Cerca", value: "Centro de Curaco de Vélez y estadio" },
    { label: "Comisión", value: "2,5%" },
  ],
  address: {
    addressPublic: "La Planchada, Curaco de Vélez",
    country: { id: 1, name: "Chile" },
    city: { id: 10208, name: "Curaco de Vélez" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.4391362",
    lng: "-73.595192",
  },
  images: propertyPhotos("624867", 18),
} satisfies PropertyRecordInput;
