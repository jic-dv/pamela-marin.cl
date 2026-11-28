import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Ficha KP560124. Origen: sitio de la corredora en KiteProp (leida el 28-11-2026).
 * https://pamelamarin58.kitepropcrm.com/site/properties/560124/oportunidad-se-vende-16-has-orilla-de-playa-isla-desertores-chaiten
 */
export const property560124 = {
  id: "560124",
  reference: "KP560124",
  propertyTitle: "Isla Chulín, 16 hectáreas con orilla de playa en Chaitén",
  propertyDescription:
    "<p>Invierta en un activo único de 16 hectáreas que combina la exclusividad de una isla con la logística del continente. Ubicada en la Isla Chulín (Desertores), un punto privilegiado para el avistamiento de ballenas y la vida náutica.</p><ul><li>200 metros de playa</li><li>Orientación con vistas al archipiélago y atardeceres</li><li>Ruta de ballenas: avistamiento de cetáceos desde la costa (Golfo de Corcovado)</li><li>Vertiente de gran caudal, agua pura tipo río dentro del campo</li><li>3 hectáreas de humedal dentro del predio</li><li>Luz eléctrica: factibilidad inmediata (postación fuera del predio)</li><li>Casa para remodelar y huella de construcción lista para un proyecto de restauración</li><li>Cercanía a actividad acuícola</li></ul><p>Distancias: a Chaitén, 45 a 60 minutos en lancha (punto de abastecimiento, salud, aeródromo y Carretera Austral); a Achao, 1,5 a 2 horas. Al volcán Chaitén, a sólo minutos de navegación desde el puerto de Chaitén; a las Termas de Amarillo, con acceso rápido vía Chaitén; y al Parque Pumalín.</p><p>Valor de paño completo: $120.000.000 CLP.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Campo",
  currencyId: "CLP",
  propertyPrice: 120000000,
  highlighted: true,
  createdAt: "2026-08-31T23:10:54.000Z",
  updatedAt: "2026-08-31T23:10:54.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "160000",
    hectares: 16,
    frontageMeters: 200,
    geography: "Isla",
    hasElectricity: false,
  },
  attributes: [
    { label: "Venta", value: "Paño completo" },
    { label: "Frente de playa", value: "200 metros" },
    { label: "Vertiente", value: "De gran caudal, agua pura tipo río dentro del campo" },
    { label: "Humedal", value: "3 hectáreas dentro del predio" },
    { label: "Electricidad", value: "Factibilidad inmediata; postación fuera del predio" },
    { label: "Construcción", value: "Casa para remodelar; huella de construcción para un proyecto de restauración" },
    { label: "Ballenas", value: "Avistamiento desde la costa, Golfo de Corcovado" },
    { label: "Chaitén", value: "45 a 60 minutos en lancha" },
    { label: "Achao", value: "1,5 a 2 horas" },
    { label: "Atractivos", value: "Volcán Chaitén, Termas de Amarillo y Parque Pumalín" },
    { label: "Comisión", value: "2,5%" },
  ],
  address: {
    addressPublic: "Isla Chulín (Desertores)",
    country: { id: 1, name: "Chile" },
    city: { id: 10207, name: "Chaitén" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.629367336984",
    lng: "-73.044775894097",
  },
  images: propertyPhotos("560124", 22),
} satisfies PropertyRecordInput;
