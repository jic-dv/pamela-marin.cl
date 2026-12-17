import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Ficha KP627383. Origen: sitio de la corredora en KiteProp (leida el 17-12-2026). La ubicacion es la del mapa del
 * origen. El detalle del origen dice 2023 de construccion y el texto "menos de tres anos de antiguedad": se publica
 * el ano.
 * https://pamelamarin58.kitepropcrm.com/site/properties/627383/en-venta-hermosa-casa-orilla-de-rio-ancud-chiloe
 * Fotos: public/images/propiedades/627383 (16, sin repetidas).
 */
export const property627383 = {
  id: "627383",
  reference: "KP627383",
  propertyTitle: "Casa con vista y acceso al río Quempillén en Ancud, Chiloé",
  propertyDescription:
    "<p>Hermosa propiedad en el sector Capilla de Quempillén, comuna de Ancud. Emplazada en un terreno de 5.400 m², ofrece vistas panorámicas al río Quempillén y al humedal, en un entorno natural de tranquilidad y privacidad.</p><p>La vivienda cuenta con 260 m² construidos, distribuidos en dos pisos, y tiene menos de tres años de antigüedad.</p><ul><li>Terreno de 5.400 m²</li><li>Superficie construida de 260 m²</li><li>6 dormitorios</li><li>4 baños</li><li>Walk-in closet</li><li>Amplio living comedor</li><li>Cocina con despensa</li><li>Lavandería</li><li>Terraza</li><li>Quincho</li><li>Espacio de juegos infantiles</li><li>Bodega</li><li>Ventanas termopanel</li><li>Portón eléctrico</li><li>Acceso directo al río Quempillén</li></ul><p>Incluye refrigerador empotrado y estufa mixta a leña o pellet.</p><p>En la comuna de Ancud y sus alrededores se encuentran atractivos como el Fuerte San Antonio, los Islotes de Puñihuil, la Costanera de Ancud, la Playa Arena Gruesa, la Bahía de Caulín y la Iglesia de Chacao.</p><p>Una excelente alternativa para quienes buscan una vivienda familiar con amplios espacios exteriores, vistas al río y contacto directo con la naturaleza chilota.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Casa",
  currencyId: "CLP",
  propertyPrice: 235000000,
  highlighted: false,
  createdAt: "2026-12-17T03:00:00.000Z",
  updatedAt: "2026-12-17T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "5400",
    constructedSurface: "260",
    numberOfFloors: "2",
    bedrooms: "6",
    bathrooms: "4",
    numberOfParkingSpaces: "2",
    yearOfConstruction: 2023,
    typeOfHeating: "Estufa mixta a leña o pellet",
    hasHeating: true,
    hasParking: true,
    hasKitchen: true,
    hasDiningRoom: true,
    hasLivingRoom: true,
    hasClosets: true,
    hasThermalPanel: true,
  },
  attributes: [
    { label: "Venta", value: "Precio de venta $235.000.000; se aceptan ofertas formales" },
    { label: "Terreno", value: "5.400 m²" },
    { label: "Año de construcción", value: "2023" },
    { label: "Ambientes", value: "6" },
    { label: "Walk-in closet", value: "Sí" },
    { label: "Cocina", value: "Con despensa" },
    { label: "Lavandería", value: "Sí" },
    { label: "Terraza", value: "Sí" },
    { label: "Quincho", value: "Sí" },
    { label: "Juegos infantiles", value: "Espacio para juegos infantiles" },
    { label: "Bodega", value: "Sí" },
    { label: "Portón", value: "Eléctrico" },
    { label: "Acceso al río", value: "Acceso directo al río Quempillén" },
    { label: "Equipamiento incluido", value: "Refrigerador empotrado y estufa mixta a leña o pellet" },
    { label: "Comisión", value: "2,5%" },
  ],
  address: {
    addressPublic: "Capilla de Quempillén",
    country: { id: 1, name: "Chile" },
    city: { id: 10213, name: "Ancud" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-41.868778963956",
    lng: "-73.738329328685",
  },
  images: propertyPhotos("627383", 16),
} satisfies PropertyRecordInput;
