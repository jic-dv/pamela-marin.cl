import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Aviso 149637085 de Chilepropiedades (leido el 28-11-2026). Casa de dos pisos con vista al mar en Caicumeo, Ancud,
 * equipada. El aviso dice superficie de terreno 240 m2 y 75 m2 construidos; se publica la superficie construida y
 * la del terreno tal como figura, por confirmar.
 * https://chilepropiedades.cl/ver-publicacion/venta/ancud/casa/caicumeo/149637085
 * Fotos: public/images/propiedades/149637085 (8, sin repetidas).
 */
export const property149637085 = {
  id: "149637085",
  reference: "149637085",
  propertyTitle: "Casa amoblada de dos pisos con vista al mar en Caicumeo, Ancud",
  propertyDescription:
    "<p>Amplia y acogedora casa de dos pisos en calle Caicumeo, en Ancud. Desde el dormitorio principal se disfruta de una vista panorámica al mar.</p><ul><li>4 dormitorios y 1 baño</li><li>Living comedor y cocina equipada</li><li>Bodega y patio trasero</li><li>Estacionamiento para 2 vehículos</li></ul><p>Se vende equipada, con lavadora, clósets, camas y estufa a combustión. Se acepta pago al contado o crédito hipotecario, sin comisión para el comprador.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Casa",
  currencyId: "CLP",
  propertyPrice: 125000000,
  highlighted: false,
  createdAt: "2026-11-19T03:00:00.000Z",
  updatedAt: "2026-11-19T03:00:00.000Z",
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
    { label: "Venta", value: "Casa amoblada y equipada" },
    { label: "Vista", value: "Panorámica al mar desde el dormitorio principal" },
    { label: "Equipamiento", value: "Lavadora, clósets, camas y estufa a combustión" },
    { label: "Forma de pago", value: "Al contado o crédito hipotecario" },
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
