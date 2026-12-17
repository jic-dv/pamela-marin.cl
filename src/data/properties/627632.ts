import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Ficha KP627632. Origen: sitio de la corredora en KiteProp (leida el 17-12-2026). La ubicacion es la del mapa del
 * origen. Contradicciones del origen: la superficie dice 88.000 m2 en el encabezado y el detalle, y 8.800 m2 en la
 * descripcion; el precio dice $59.990.000 en el encabezado y el detalle, y $60.000.000 en la descripcion. Se publica
 * 8.800 m2 (coherente con el precio y con la descripcion) y $59.990.000, por confirmar con la corredora. El detalle
 * tambien declara 3 estacionamientos en un sitio: no se publica.
 * https://pamelamarin58.kitepropcrm.com/site/properties/627632/terreno-orilla-carretera-a-pasos-aerodromo-palqui
 * Fotos: public/images/propiedades/627632 (29, sin repetidas; el origen muestra 25).
 */
export const property627632 = {
  id: "627632",
  reference: "KP627632",
  propertyTitle: "Terreno de 8.800 m² a orilla de carretera, a pasos del aeródromo de Palqui, Curaco de Vélez",
  propertyDescription:
    "<p>Se vende terreno en Tolquién, comuna de Curaco de Vélez, Chiloé, en un entorno natural y tranquilo, con acceso directo desde la ruta asfaltada W-579, camino a Palqui.</p><ul><li>Superficie de 8.800 m²</li><li>Factibilidad de agua mediante APR</li><li>Factibilidad de electricidad</li><li>Acceso directo desde camino principal asfaltado</li><li>Sector con ripio y material pedregoso a la vista, cuyo posible aprovechamiento como áridos puede ser evaluado</li><li>Entorno rural rodeado de vegetación y paisajes chilotes</li></ul><p>Una buena alternativa para quienes buscan comprar un terreno en Chiloé, proyectar una vivienda o hacer una inversión inmobiliaria. Agenda tu visita.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Sitio",
  currencyId: "CLP",
  propertyPrice: 59990000,
  highlighted: false,
  createdAt: "2026-12-17T03:00:00.000Z",
  updatedAt: "2026-12-17T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "8800",
  },
  attributes: [
    { label: "Venta", value: "Precio de venta $59.990.000" },
    { label: "Terreno", value: "8.800 m²" },
    { label: "Acceso", value: "Directo desde la ruta asfaltada W-579, camino a Palqui" },
    { label: "Agua", value: "Factibilidad mediante APR" },
    { label: "Electricidad", value: "Factibilidad" },
    { label: "Áridos", value: "Sector con ripio y material pedregoso; su aprovechamiento puede ser evaluado" },
    { label: "Comisión", value: "2,5%" },
  ],
  address: {
    addressPublic: "Tolquién",
    country: { id: 1, name: "Chile" },
    city: { id: 10208, name: "Curaco de Vélez" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.4443682",
    lng: "-73.5620562",
  },
  images: propertyPhotos("627632", 29),
} satisfies PropertyRecordInput;
