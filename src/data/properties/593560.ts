import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Ficha KP593560. Origen: sitio de la corredora en KiteProp (leida el 28-11-2026).
 * https://pamelamarin58.kitepropcrm.com/site/properties/593560/casa-nueva-vista-al-mar-isla-quinchao-achao-chiloe
 */
export const property593560 = {
  id: "593560",
  reference: "KP593560",
  propertyTitle: "Casa nueva con vista al mar en Achao",
  propertyDescription:
    "<p>Se vende casa nueva de 114 m² construidos, emplazada en un amplio sitio urbano de 2.014 m², en Achao, comuna de Quinchao.</p><p>La propiedad destaca por su privilegiada vista panorámica al mar, la cordillera y las islas interiores, además de sus espacios amplios y excelente iluminación natural.</p><ul><li>114 m² construidos</li><li>Sitio urbano de 2.014 m²</li><li>3 dormitorios y 2 baños</li><li>2 estacionamientos</li><li>Living comedor amplio y luminoso</li><li>Agua y electricidad instaladas</li><li>3 cámaras de inspección</li></ul><p>Construcción nueva en madera de pino, con terminaciones con molduras, revestimiento interior Wall Panel y ventanas de termopanel con doble vidrio. Buena aislación térmica y acústica.</p><p>A pocos minutos del centro de Achao, comercios, establecimientos educacionales, servicios de salud, Plaza de Armas, costanera y playa. También tiene buena conexión con los principales atractivos turísticos y patrimoniales de la Isla Quinchao.</p><p>Por sus características, es una excelente alternativa como vivienda permanente, segunda residencia o inversión para desarrollar un proyecto de alojamiento turístico.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Casa",
  currencyId: "CLP",
  propertyPrice: 250000000,
  highlighted: true,
  createdAt: "2026-10-21T20:24:06.000Z",
  updatedAt: "2026-10-21T20:24:06.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "2014",
    constructedSurface: "114",
    numberOfFloors: "1",
    bedrooms: "3",
    bathrooms: "2",
    numberOfParkingSpaces: "2",
    yearOfConstruction: 2026,
    hasParking: true,
    hasLivingRoom: true,
    hasThermalPanel: true,
    hasRunningWater: true,
    hasElectricity: true,
  },
  attributes: [
    { label: "Venta", value: "Casa nueva, lista para habitar" },
    { label: "Construcción", value: "Madera de pino; terminaciones con molduras y revestimiento Wall Panel" },
    { label: "Vista", value: "Al mar, la cordillera y las islas interiores" },
    { label: "Instalaciones", value: "3 cámaras de inspección" },
    { label: "Ubicación", value: "Sector urbano de Achao, a pocos minutos del centro, la costanera y la playa" },
    { label: "Uso", value: "Vivienda permanente, segunda residencia o alojamiento turístico" },
    { label: "Comisión", value: "2,5%" },
  ],
  address: {
    addressPublic: "Ricardo Jara, Achao",
    country: { id: 1, name: "Chile" },
    city: { id: 10206, name: "Quinchao" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.469133158854",
    lng: "-73.5006040767",
  },
  images: propertyPhotos("593560", 19),
} satisfies PropertyRecordInput;
