import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Ficha KP627639. Origen: sitio de la corredora en KiteProp (leida el 17-12-2026). La ubicacion es la del mapa del
 * origen. El aviso publica una parcela de 6.200 m2 a $33.000.000 (encabezado y detalle), pero su descripcion lista
 * tres parcelas del mismo sector (5.300 m2 a $28.000.000, 6.200 m2 a $33.000.000 y 8.900 m2 a $45.000.000): se publica
 * la de 6.200 m2 y las otras dos van como atributo, por confirmar con la corredora. El titulo del origen habla de
 * "bosque nativo", que la descripcion asigna a las otras dos parcelas y no a la de 6.200 m2: el titulo publicado lo
 * omite. El origen no trae tipo ni operacion como campos; su categoria es "Campos y predios agricolas".
 * https://pamelamarin58.kitepropcrm.com/site/properties/627639/oportunidad-de-inversion-vista-al-mar-y-bosque-nativo-isla-quinchao
 * Fotos: public/images/propiedades/627639 (9, sin repetidas).
 */
export const property627639 = {
  id: "627639",
  reference: "KP627639",
  propertyTitle: "Parcela de 6.200 m² con vista al mar en Putique, Isla Quinchao",
  propertyDescription:
    "<p>Parcela en venta en el sector Putique, con acceso por el camino a Coñab, a unos 2 km de Achao, Isla Quinchao, Chiloé.</p><ul><li>Superficie de 6.200 m²</li><li>Vista al mar</li><li>Terreno con pendiente</li><li>Empalme eléctrico en gestión</li><li>Agua por pozo</li></ul><p>En el mismo sector hay otras dos parcelas en venta: una de 5.300 m² con bosque nativo y otra de 8.900 m² con bosque nativo.</p><p>A pocos minutos se encuentran atractivos como la Iglesia Santa María de Loreto de Achao (Patrimonio Mundial), el Mirador Alto de la Paloma y los humedales de Chullec y Curaco de Vélez, ideales para la observación de aves. La documentación está al día para la transferencia y hay fácil acceso a los servicios de Achao.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Campo",
  currencyId: "CLP",
  propertyPrice: 33000000,
  highlighted: false,
  createdAt: "2026-12-17T03:00:00.000Z",
  updatedAt: "2026-12-17T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "6200",
    geography: "Vista al mar",
  },
  attributes: [
    { label: "Venta", value: "Precio de venta $33.000.000" },
    { label: "Terreno", value: "6.200 m²" },
    { label: "Acceso", value: "Camino a Coñab, a unos 2 km de Achao" },
    { label: "Agua", value: "Pozo" },
    { label: "Electricidad", value: "Empalme eléctrico en gestión" },
    { label: "Otras parcelas del sector", value: "5.300 m² con bosque nativo a $28.000.000; 8.900 m² con bosque nativo a $45.000.000" },
    { label: "Documentación", value: "Al día para la transferencia" },
    { label: "Comisión", value: "2,5%" },
  ],
  address: {
    addressPublic: "Putique",
    country: { id: 1, name: "Chile" },
    city: { id: 10206, name: "Quinchao" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.502412",
    lng: "-73.4916459",
  },
  images: propertyPhotos("627639", 9),
} satisfies PropertyRecordInput;
