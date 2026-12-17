import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Ficha KP627623. Origen: sitio de la corredora en KiteProp (leida el 17-12-2026). La ubicacion es la del mapa del
 * origen. El origen titula "Villa Galicia" y la descripcion dice "Villa Nueva Galicia": se publica Villa Nueva
 * Galicia. Su campo "Direccion" dice "Eduardo cerna" (parece un nombre, no una calle) y no se publica. El origen no
 * trae anio de construccion ni fecha de publicacion.
 * https://pamelamarin58.kitepropcrm.com/site/properties/627623/casa-en-venta-villa-galicia-castro
 * Fotos: public/images/propiedades/627623 (17, sin repetidas; 05 y 14 conservan un resto de la marca vieja).
 */
export const property627623 = {
  id: "627623",
  reference: "KP627623",
  propertyTitle: "Casa de 4 dormitorios en Villa Nueva Galicia, Castro",
  propertyDescription:
    "<p>Casa de dos pisos en Villa Nueva Galicia, comuna de Castro, Chiloé. Cuenta con 107 m² construidos en un terreno de 126 m².</p><ul><li>4 dormitorios con clóset</li><li>2 baños completos: el del primer piso con shower door y el del segundo con tina</li><li>Living amplio</li><li>Cocina espaciosa</li><li>Estacionamiento techado</li><li>2 bodegas con puertas independientes</li><li>Estufa de combustión lenta</li><li>Calefont</li><li>Primer piso de hormigón armado revestido con vinilit</li><li>Segundo piso con piso flotante</li></ul><p>Una excelente alternativa para quienes buscan una vivienda familiar en Castro.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Casa",
  currencyId: "CLP",
  propertyPrice: 95000000,
  highlighted: false,
  createdAt: "2026-12-17T03:00:00.000Z",
  updatedAt: "2026-12-17T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "126",
    constructedSurface: "107",
    numberOfFloors: "2",
    bedrooms: "4",
    bathrooms: "2",
    numberOfParkingSpaces: "1",
    typeOfHeating: "Estufa de combustión lenta",
    hasHeating: true,
    hasParking: true,
    hasKitchen: true,
    hasLivingRoom: true,
    hasClosets: true,
  },
  attributes: [
    { label: "Venta", value: "Precio de venta $95.000.000" },
    { label: "Terreno", value: "126 m²" },
    { label: "Ambientes", value: "4" },
    { label: "Estacionamiento", value: "Techado" },
    { label: "Bodegas", value: "2, con puertas independientes" },
    { label: "Agua caliente", value: "Calefont" },
    { label: "Primer piso", value: "Hormigón armado revestido con vinilit" },
    { label: "Segundo piso", value: "Piso flotante" },
    { label: "Comisión", value: "2,5%" },
  ],
  address: {
    addressPublic: "Villa Nueva Galicia",
    country: { id: 1, name: "Chile" },
    city: { id: 10211, name: "Castro" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.4640248",
    lng: "-73.7820762",
  },
  images: propertyPhotos("627623", 17),
} satisfies PropertyRecordInput;
