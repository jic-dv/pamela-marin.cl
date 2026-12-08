import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Aviso 149637085 de Chilepropiedades (leido el 28-11-2026). Casa de dos pisos con vista al mar en Caicumeo, Ancud,
 * equipada. El aviso dice superficie de terreno 240 m2 y 75 m2 construidos; se publica la superficie construida y
 * la del terreno tal como figura, por confirmar.
 * https://chilepropiedades.cl/ver-publicacion/venta/ancud/casa/caicumeo/149637085
 * Desde el 08-12-2026 (pedido del cliente) se publica como arriendo con compromiso de compra: $450.000 al mes, y el
 * valor de venta ($125.000.000) va como atributo. Texto entregado por el cliente.
 * Fotos: public/images/propiedades/149637085 (8, sin repetidas).
 */
export const property149637085 = {
  id: "149637085",
  reference: "149637085",
  propertyTitle: "Casa en arriendo con compromiso de compra en Ancud",
  propertyDescription:
    "<p>Ubicada en calle Caicumeo, Ancud, Chiloé. En esta modalidad, el monto pagado por concepto de arriendo se descuenta del valor de venta de la propiedad.</p><p>La casa se encuentra en segundo piso y cuenta con vista panorámica al mar. Está ubicada cerca del nuevo Hospital de Ancud.</p><p>Características:</p><ul><li>4 dormitorios</li><li>1 baño</li><li>Amplio living comedor</li><li>Cocina equipada</li><li>Bodega</li><li>Patio trasero</li><li>Estacionamiento para 2 vehículos</li></ul><p>Se entrega equipada con lavadora, clósets, combustión, camas y cocina completamente equipada. La documentación de la propiedad se encuentra al día.</p><p>Arriendo mensual: $450.000</p><p>Valor de venta: $125.000.000</p><p>Se acepta crédito hipotecario o pago al contado.</p>",
  typeOfOperationId: "Arriendo",
  typeOfPropertyId: "Casa",
  currencyId: "CLP",
  propertyPrice: 450000,
  highlighted: false,
  createdAt: "2026-11-19T03:00:00.000Z",
  updatedAt: "2026-12-08T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "240",
    constructedSurface: "75",
    numberOfFloors: "2",
    bedrooms: "4",
    bathrooms: "1",
    numberOfParkingSpaces: "2",
    hasParking: true,
    hasKitchen: true,
    hasLivingRoom: true,
    hasDiningRoom: true,
    hasClosets: true,
    hasRunningWater: true,
    hasElectricity: true,
  },
  attributes: [
    { label: "Modalidad", value: "Arriendo con compromiso de compra: lo pagado en arriendo se descuenta del valor de venta" },
    { label: "Valor de venta", value: "$125.000.000" },
    { label: "Vista", value: "Panorámica al mar" },
    { label: "Cerca", value: "Nuevo Hospital de Ancud" },
    { label: "Equipamiento", value: "Lavadora, clósets, combustión, camas y cocina completamente equipada" },
    { label: "Documentación", value: "Al día" },
    { label: "Forma de pago", value: "Crédito hipotecario o pago al contado" },
    { label: "Comisión", value: "Sin comisión para el comprador" },
  ],
  address: {
    addressPublic: "Caicumeo, Ancud",
    country: { id: 1, name: "Chile" },
    city: { id: 10213, name: "Ancud" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-41.8755863",
    lng: "-73.8113726",
  },
  images: propertyPhotos("149637085", 8),
} satisfies PropertyRecordInput;
