import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Ficha KP602950. Origen: sitio de la corredora en KiteProp (leida el 28-11-2026).
 * https://pamelamarin58.kitepropcrm.com/site/properties/602950/orilla-de-playa-avistamiento-de-aves-quilquico-rilan-chiloe
 */
export const property602950 = {
  id: "602950",
  reference: "KP602950",
  propertyTitle: "Propiedad costera de 2,53 hectáreas junto al Humedal de Pullao",
  propertyDescription:
    "<p>Propiedad costera ubicada en Quilquico, península de Rilán, comuna de Castro, en primera línea de playa y junto al Humedal de Pullao, reconocido internacionalmente por su relevancia para las aves migratorias y la biodiversidad.</p><p>Con una superficie de 2,53 hectáreas y aproximadamente 250 metros de frente de playa natural, ofrece vistas despejadas al humedal y al mar interior de Chiloé, en un entorno de especial atractivo para la conservación, la observación de aves y el turismo de naturaleza.</p><p>La península de Rilán destaca por su desarrollo turístico y residencial, con presencia de hoteles de alto estándar y proyectos de segunda vivienda.</p><ul><li>Superficie total de 2,53 hectáreas</li><li>Aproximadamente 250 metros de frente de playa natural</li><li>Vistas al Humedal de Pullao y al mar interior de Chiloé</li><li>Topografía plana, con presencia de dos arroyos</li><li>Uso de suelo agrícola</li><li>Subdivisión aprobada por el SAG en 5 parcelas de media hectárea</li><li>Derechos de agua inscritos por 5 litros por segundo</li><li>Conexión eléctrica instalada</li></ul><p>Construcciones existentes: cabaña de 65 m², domo de 30 m² y bodega de 18 m².</p><p>Por sus características y entorno, presenta potencial para iniciativas de turismo de naturaleza, lodge u hotel boutique, ecoturismo, turismo científico, centro de observación de aves o conservación privada.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Campo",
  currencyId: "UF",
  propertyPrice: 11900,
  highlighted: true,
  createdAt: "2026-11-01T21:16:15.000Z",
  updatedAt: "2026-11-01T21:16:15.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  // El texto del origen dice 2,53 ha (25.300 m2); el detalle dice 25.000 m2. Se publica el texto.
  characteristics: {
    surface: "25300",
    hectares: 2.53,
    frontageMeters: 250,
    landShape: "Plano",
    geography: "Costa",
    hasElectricity: true,
    hasFlatSurface: true,
  },
  attributes: [
    { label: "Venta", value: "Propiedad completa" },
    { label: "Frente de playa", value: "Aprox. 250 m de playa natural" },
    { label: "Humedal", value: "Junto al Humedal de Pullao, reconocido por las aves migratorias" },
    { label: "Vistas", value: "Al humedal y al mar interior de Chiloé" },
    { label: "Arroyos", value: "Dos arroyos" },
    { label: "Uso de suelo", value: "Agrícola" },
    { label: "Subdivisión", value: "Aprobada por el SAG en 5 parcelas de media hectárea" },
    { label: "Derechos de agua", value: "5 litros por segundo inscritos" },
    { label: "Construcciones", value: "Cabaña de 65 m², domo de 30 m² y bodega de 18 m²" },
    { label: "Acceso", value: "Camino rural, a 1,3 km del camino principal; a unos 25 km del aeródromo" },
    { label: "Potencial", value: "Turismo de naturaleza, lodge u hotel boutique, ecoturismo, observación de aves o conservación" },
    { label: "Comisión", value: "2,5%" },
  ],
  address: {
    addressPublic: "Quilquico, península de Rilán",
    country: { id: 1, name: "Chile" },
    city: { id: 10204, name: "Castro" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.484683404321",
    lng: "-73.672733228369",
  },
  images: propertyPhotos("602950", 28),
} satisfies PropertyRecordInput;
