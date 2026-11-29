import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Aviso 125986199 de Chilepropiedades (leido el 29-11-2026). Departamento en primer piso de Avenida Argentina 320,
 * Antofagasta. El precio bajo de $140.000.000 a $130.000.000. La coordenada es la primera del mapa del aviso (las
 * demas son comercios y servicios cercanos).
 * https://chilepropiedades.cl/ver-publicacion/venta/antofagasta/departamento/avenida-argentina-320/125986199
 * Fotos: public/images/propiedades/125986199 (12, sin repetidas).
 */
export const property125986199 = {
  id: "125986199",
  reference: "125986199",
  propertyTitle: "Departamento de 3 dormitorios en Avenida Argentina, Antofagasta",
  propertyDescription:
    "<p>Departamento en primer piso en Avenida Argentina 320, sector Centro Sur de Antofagasta, con excelente ubicación y listo para habitar.</p><ul><li>3 dormitorios con clóset y 1 baño completo</li><li>Amplio living comedor y cocina independiente</li><li>Loggia y un espacio pequeño de bodega</li><li>Estacionamiento propio, pavimentado y cubierto</li><li>Acceso controlado para vehículos por ambas calles</li></ul><p>Con acceso directo a la Coviefi y cerca de universidades, el Estadio Regional, el Casino Enjoy y las Ruinas de Huanchaca. A pasos de supermercados Jumbo, Unimarc y Easy, y a 6 calles del Balneario Municipal.</p><p>Se aceptan ofertas serias y formales.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Departamento",
  currencyId: "CLP",
  propertyPrice: 130000000,
  highlighted: false,
  createdAt: "2026-10-30T03:00:00.000Z",
  updatedAt: "2026-10-30T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    constructedSurface: "70",
    numberOfFloors: "1",
    bedrooms: "3",
    bathrooms: "1",
    numberOfParkingSpaces: "1",
    ggcc: 6000,
    hasParking: true,
    hasKitchen: true,
    hasLivingRoom: true,
    hasDiningRoom: true,
    hasClosets: true,
  },
  attributes: [
    { label: "Venta", value: "Precio rebajado de $140.000.000 a $130.000.000" },
    { label: "Piso", value: "Primero" },
    { label: "Gastos comunes", value: "$6.000" },
    { label: "Pisos interiores", value: "Cerámico" },
    { label: "Estacionamiento", value: "Propio, pavimentado y cubierto" },
    { label: "Bodega", value: "Espacio pequeño de almacenamiento" },
    { label: "Supermercados", value: "Jumbo a 323 metros; Unimarc a 530 metros" },
    { label: "Comisión", value: "2% + IVA" },
  ],
  address: {
    addressPublic: "Avenida Argentina 320, Sector Centro Sur",
    country: { id: 1, name: "Chile" },
    city: { id: 10215, name: "Antofagasta" },
    state: { id: 2, name: "Antofagasta" },
    lat: "-23.6800985",
    lng: "-70.4067762",
  },
  images: propertyPhotos("125986199", 12),
} satisfies PropertyRecordInput;
