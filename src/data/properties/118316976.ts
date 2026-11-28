import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Aviso 118316976 de Chilepropiedades (leido el 28-11-2026). Parcela de la Reserva Rio San Pedro, cerca de Castro.
 * Se vende una accion de la sociedad administradora (copropiedad de la reserva), no un inmueble con inscripcion propia.
 * El encabezado dice $27.200.000 y la descripcion "desde $32.800.000": se publica el primero, por confirmar.
 * https://chilepropiedades.cl/ver-publicacion/venta/castro/parcela/ruta-w-460/118316976
 * Fotos: public/images/propiedades/118316976 (10, sin repetidas).
 */
export const property118316976 = {
  id: "118316976",
  reference: "118316976",
  propertyTitle: "Parcela de conservación de 5.000 m² en Reserva Río San Pedro, Castro",
  propertyDescription:
    "<p>Parcelas de conservación en la Reserva Río San Pedro, cerca de Castro. Un entorno de alto valor ecológico, pensado para conectar con la naturaleza en un ambiente privado y protegido.</p><p>Al elegir tu parcela adquieres una acción de la sociedad administradora, y con ella te conviertes en copropietario de la reserva, de sus áreas de conservación, corredores biológicos y acceso a los ríos San Pedro y Cude.</p><ul><li>40 hectáreas de conservación nativa</li><li>Acceso a ríos, trekking y kayak</li><li>Portón automático</li><li>Sistema de agua potable propio</li><li>Red de distribución eléctrica subterránea</li><li>Rol individual</li></ul><p>Observación de flora y fauna nativa, como pudú y chucao, y reforestación activa con más de 6.800 ejemplares de notro, coihue y luma.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Parcela",
  currencyId: "CLP",
  propertyPrice: 27200000,
  highlighted: false,
  createdAt: "2026-11-28T03:00:00.000Z",
  updatedAt: "2026-11-28T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "5000",
    hasElectricity: true,
    hasRunningWater: true,
  },
  attributes: [
    { label: "Modelo", value: "Se compra una acción de la sociedad administradora; copropiedad de la reserva" },
    { label: "Precio", value: "$27.200.000 en el encabezado; la descripción dice desde $32.800.000 (por confirmar)" },
    { label: "Reserva", value: "40 hectáreas de conservación nativa" },
    { label: "Ríos", value: "Acceso a los ríos San Pedro y Cude" },
    { label: "Actividades", value: "Trekking, kayak y pesca deportiva" },
    { label: "Comisión", value: "No informada en el aviso" },
  ],
  address: {
    addressPublic: "Reserva Río San Pedro, Castro",
    country: { id: 1, name: "Chile" },
    city: { id: 10211, name: "Castro" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.378601524936634",
    lng: "-73.80117416381837",
  },
  images: propertyPhotos("118316976", 10),
} satisfies PropertyRecordInput;
