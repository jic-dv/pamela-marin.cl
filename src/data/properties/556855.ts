import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Ficha KP556855. Origen: sitio de la corredora en KiteProp (leida el 28-11-2026).
 * https://pamelamarin58.kitepropcrm.com/site/properties/556855/se-vende-1275hectareas-orilla-de-playa-vista-al-canal-dalcahue-isla-quinchao-chiloe
 */
export const property556855 = {
  id: "556855",
  reference: "KP556855",
  propertyTitle: "Campo de 12,75 hectáreas con 250 metros de playa frente al Canal Dalcahue",
  propertyDescription:
    "<p>Propiedad exclusiva de 12,75 hectáreas continuas en el sector de San Javier, Chiloé, con 250 metros de playa. Combina lomajes suaves, zonas planas, recursos hídricos propios y una vista panorámica privilegiada al Canal de Dalcahue. Incluye una antigua casa tradicional chilota para restaurar.</p><p>Ideal para desarrollo inmobiliario, proyectos turísticos de alto estándar (lodge o glamping) o conservación sustentable.</p><ul><li>Vistas panorámicas al Canal de Dalcahue</li><li>Vertientes naturales internas y deslinde con riachuelo</li><li>Extensas áreas de bosque nativo y topografía mixta: zonas planas y lomajes</li><li>Casa chilota antigua revestida en tejuelas, para restaurar</li><li>Factibilidad real de conexión eléctrica</li><li>Cercano a las Pasarelas de Dian, polo de avistamiento de aves</li></ul><p>Se vende sólo el paño completo.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Campo",
  currencyId: "CLP",
  propertyPrice: 540000000,
  highlighted: true,
  createdAt: "2026-08-23T23:05:06.000Z",
  updatedAt: "2026-08-23T23:05:06.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  // El título y las dimensiones dicen 12,75 ha (127.500 m2); el campo "Superficie total" dice 12 ha.
  characteristics: {
    surface: "127500",
    hectares: 12.75,
    frontageMeters: 250,
    geography: "Costa",
    landShape: "Mixto",
    hasFlatSurface: false,
    hasElectricity: false,
    hasRunningWater: true,
  },
  attributes: [
    { label: "Venta", value: "Paño completo" },
    { label: "Frente de playa", value: "250 metros" },
    { label: "Vistas", value: "Panorámica al Canal de Dalcahue" },
    { label: "Recursos hídricos", value: "Vertientes naturales internas y deslinde con riachuelo" },
    { label: "Vegetación", value: "Extensas áreas de bosque nativo" },
    { label: "Construcción", value: "Casa chilota antigua revestida en tejuelas, para restaurar" },
    { label: "Electricidad", value: "Factibilidad real de conexión" },
    { label: "Avistamiento de aves", value: "Cercano a las Pasarelas de Dian" },
    { label: "Aeropuerto Mocopulli", value: "20 minutos" },
    { label: "Dalcahue", value: "15 minutos" },
    { label: "Castro", value: "30 minutos" },
    { label: "Achao", value: "35 minutos" },
    { label: "Comisión", value: "2,5%" },
  ],
  address: {
    addressPublic: "San Javier, Isla Quinchao",
    country: { id: 1, name: "Chile" },
    city: { id: 10208, name: "Curaco de Vélez" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.389785",
    lng: "-73.6306429",
  },
  images: propertyPhotos("556855", 24),
} satisfies PropertyRecordInput;
