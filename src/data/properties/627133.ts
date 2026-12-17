import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Ficha KP627133. Origen: Portal Inmobiliario (MLC-2513227635), publicada con KiteProp; datos pegados por el cliente el
 * 16-12-2026 porque el portal bloquea la lectura automatica. Discrepancias del origen: "Amoblado: No" frente a
 * "semiamoblada" en el texto, y "Terraza: No" frente a "Terraza" en la lista de la descripcion: se publica lo que dice
 * el texto. La ubicacion es APROXIMADA (caserio Ten Ten, segun OpenStreetMap): el cliente solo envio una captura del
 * mapa, sin coordenadas; reemplazar por las exactas cuando las envie.
 * Fotos: public/images/propiedades/627133 (14, sin repetidas).
 */
export const property627133 = {
  id: "627133",
  reference: "KP627133",
  propertyTitle: "Casa semiamoblada de 3 dormitorios en primera línea de playa, Ten Ten, Castro",
  propertyDescription:
    "<p>Hermosa casa semiamoblada en arriendo, en Ten Ten, en primera línea de playa y a solo 7 minutos de Castro, en un entorno natural con un hermoso jardín.</p><ul><li>3 dormitorios</li><li>Segundo piso tipo loft</li><li>2 baños</li><li>Walk-in clóset</li><li>Amplia cocina</li><li>Terraza</li><li>Casa semiamoblada</li><li>Triple sistema de calefacción: eléctrica, a pellet y a leña</li><li>Hermoso jardín</li><li>Invernadero</li><li>Servicio de jardinero incluido</li></ul><p>Una excelente alternativa para quienes buscan disfrutar de la tranquilidad y el entorno costero de Chiloé, con fácil acceso a la ciudad de Castro.</p>",
  typeOfOperationId: "Arriendo",
  typeOfPropertyId: "Casa",
  currencyId: "CLP",
  propertyPrice: 990000,
  highlighted: false,
  createdAt: "2026-12-16T03:00:00.000Z",
  updatedAt: "2026-12-16T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    constructedSurface: "207",
    numberOfFloors: "2",
    bedrooms: "3",
    bathrooms: "2",
    numberOfParkingSpaces: "2",
    ggcc: 0,
    typeOfHeating: "Eléctrica, a pellet y a leña",
    hasHeating: true,
    hasParking: true,
    hasKitchen: true,
    hasDiningRoom: true,
    hasLivingRoom: true,
    hasSuite: true,
    hasClosets: true,
    hasGreenAreas: true,
    hasRunningWater: true,
  },
  attributes: [
    { label: "Arriendo", value: "Valor mensual de $990.000" },
    { label: "Superficie total", value: "207 m²" },
    { label: "Superficie útil", value: "207 m²" },
    { label: "Amoblado", value: "Semiamoblada" },
    { label: "Calefacción", value: "Eléctrica, a pellet y a leña" },
    { label: "Dormitorio en suite", value: "Sí" },
    { label: "Walk-in clóset", value: "Sí" },
    { label: "Jardín", value: "Sí, con servicio de jardinero incluido" },
    { label: "Invernadero", value: "Sí" },
    { label: "Gastos comunes", value: "$0" },
    { label: "En condominio cerrado", value: "No" },
    { label: "Admite mascotas", value: "No" },
    { label: "Distancia a Castro", value: "7 minutos" },
    { label: "Comisión", value: "50%" },
  ],
  address: {
    addressPublic: "Ten Ten",
    country: { id: 1, name: "Chile" },
    city: { id: 10204, name: "Castro" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.4671269",
    lng: "-73.7542677",
  },
  images: propertyPhotos("627133", 14),
} satisfies PropertyRecordInput;
