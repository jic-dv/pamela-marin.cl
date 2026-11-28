import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Ficha KP618204. Origen: sitio de la corredora en KiteProp (leida el 28-11-2026).
 * https://pamelamarin58.kitepropcrm.com/site/properties/618204/1234-has-hermoso-campo-colinda-con-riachuelo-palqui-chiloe
 */
export const property618204 = {
  id: "618204",
  reference: "KP618204",
  propertyTitle: "Campo de 12,34 hectáreas junto a un riachuelo en Palqui",
  propertyDescription:
    "<p>Se vende paño completo de 12,34 hectáreas en el sector de Palqui, Isla Quinchao, Chiloé. La propiedad está rodeada de naturaleza, cercana a la playa y cuenta con vista al mar desde un sector alto del terreno.</p><p>Presenta lomajes suaves y algunos sectores con pendiente; la mayor parte de su superficie es plana. Cuenta con bosque nativo, incluyendo arrayanes, ulmos, laureles y otras especies. Además, colinda con un riachuelo y tiene factibilidad de conexión a agua potable rural (APR).</p><p>Dispone de un sistema de riego con bomba monofásica sumergible e hidropack, utilizado para elevar la presión y abastecer un estanque de 3.000 litros. La factibilidad de conexión eléctrica se encuentra a aproximadamente 80 metros.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Campo",
  currencyId: "CLP",
  propertyPrice: 415000000,
  highlighted: true,
  createdAt: "2026-11-27T17:46:03.000Z",
  updatedAt: "2026-11-27T17:46:03.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  // Sin banderas de agua, luz o terreno plano: la ficha solo habla de factibilidad y de superficie plana en parte.
  // El campo "Superficie total" del origen dice 120.340 m2, pero titulo y descripcion dicen 12,34 ha (123.400 m2):
  // se usa esta ultima, pendiente de confirmar con la corredora.
  characteristics: { surface: "123400", hectares: 12.34 },
  attributes: [
    { label: "Venta", value: "Paño completo" },
    { label: "Relieve", value: "Lomajes suaves y algunos sectores con pendiente; mayormente plano" },
    { label: "Vista", value: "Al mar desde un sector alto del terreno" },
    { label: "Entorno", value: "Rodeado de naturaleza y cercano a la playa" },
    { label: "Bosque nativo", value: "Arrayanes, ulmos, laureles y otras especies" },
    { label: "Riachuelo", value: "Colinda con el terreno" },
    { label: "Agua potable", value: "Factibilidad de conexión a agua potable rural (APR)" },
    { label: "Riego", value: "Bomba monofásica sumergible, hidropack y estanque de 3.000 litros" },
    { label: "Electricidad", value: "Factibilidad de conexión a unos 80 metros" },
    { label: "Camino", value: "W 573" },
    { label: "Comisión", value: "2,5%" },
  ],
  address: {
    addressPublic: "Palqui, Isla Quinchao",
    country: { id: 1, name: "Chile" },
    city: { id: 10204, name: "Curaco de Vélez" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.4102268",
    lng: "-73.5298918",
  },
  images: propertyPhotos("618204", 22),
} satisfies PropertyRecordInput;
