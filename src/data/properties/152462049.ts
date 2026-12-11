import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Aviso 152462049 de Chilepropiedades (aviso de la corredora, leido el 10-12-2026). Casa en Villa Mirador, Castro.
 * El aviso no trae mapa ni coordenadas y su direccion es solo "Castro": la ubicacion es aproximada (centro de Castro).
 * El encabezado dice "Superficie 110 m2" y el detalle "Superficie construida 72 m2"; la descripcion aclara 110 m2 de
 * terreno y 72 m2 construidos. No informa estacionamientos, pisos ni antiguedad (las fotos muestran una escalera
 * interior, pero el aviso no declara pisos). Usa 1 UF = $41.510; el pie del sitio muestra $41.385.
 * https://chilepropiedades.cl/ver-publicacion/venta/castro/casa/castro/152462049
 * Fotos: public/images/propiedades/152462049 (18, sin repetidas; la galeria del aviso indica 18).
 */
export const property152462049 = {
  id: "152462049",
  reference: "152462049",
  propertyTitle: "Casa de 3 dormitorios en Villa Mirador, Castro",
  propertyDescription:
    "<p>Casa en venta en Villa Mirador, Castro, Chiloé, sobre un terreno de 110 m² con 72 m² construidos.</p><ul><li>3 dormitorios y 1 baño</li><li>Cocina-comedor y living</li><li>Internet gratuito</li><li>Actualmente arrendada, con uso de arriendo temporal durante el verano: una opción para quien busca invertir</li><li>Opción de venta amoblada disponible</li></ul><p>A unos 10 minutos del Parque Municipal de Castro y del SAR. La ciudad ofrece colegios, liceos y la sede de la Universidad de Los Lagos, además de atractivos como los Palafitos y la Iglesia San Francisco.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Casa",
  currencyId: "CLP",
  propertyPrice: 120000000,
  highlighted: false,
  createdAt: "2026-12-10T03:00:00.000Z",
  updatedAt: "2026-12-10T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "110",
    constructedSurface: "72",
    bedrooms: "3",
    bathrooms: "1",
    hasKitchen: true,
    hasDiningRoom: true,
    hasLivingRoom: true,
    hasInternetAccess: true,
  },
  attributes: [
    { label: "Venta", value: "Casa de 72 m² construidos en un terreno de 110 m²" },
    { label: "Cocina y comedor", value: "Cocina-comedor y living" },
    { label: "Internet", value: "Gratuito" },
    { label: "Inversión", value: "Actualmente arrendada; en verano se usa para arriendo temporal" },
    { label: "Amoblada", value: "Opción de venta amoblada disponible" },
    { label: "Cerca", value: "A unos 10 minutos del Parque Municipal y del SAR de Castro" },
    { label: "Comisión", value: "2,5%" },
  ],
  address: {
    addressPublic: "Villa Mirador, Castro",
    country: { id: 1, name: "Chile" },
    city: { id: 10211, name: "Castro" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.4725",
    lng: "-73.7646",
  },
  images: propertyPhotos("152462049", 18),
} satisfies PropertyRecordInput;
