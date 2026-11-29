import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Aviso 119321333 de Chilepropiedades (leido el 28-11-2026). Cuatro parcelas de unos 5.000 m2 cada una en Putique,
 * que se venden juntas por UF 8.000. Se publica como una sola ficha con la superficie total (20.000 m2).
 * El campo de superficie del aviso dice 5.000 m2 y el texto dice cuatro parcelas de unos 5.000 m2: se usa el total.
 * https://chilepropiedades.cl/ver-publicacion/venta/quinchao/parcela/putique/119321333
 * Fotos: public/images/propiedades/119321333 (16, sin repetidas).
 */
export const property119321333 = {
  id: "119321333",
  reference: "119321333",
  propertyTitle: "Cuatro parcelas de 5.000 m² con vista al mar en Putique, Quinchao",
  propertyDescription:
    "<p>Se venden cuatro hermosas parcelas en Putique, Isla Quinchao, con vista al mar, a las islas interiores y a la cordillera. Ideales para familias o amigos que quieran comprar en conjunto.</p><ul><li>Cuatro parcelas de unos 5.000 m² cada una, todas con rol propio</li><li>Entorno natural con vegetación</li><li>Factibilidad de agua potable rural (APR) por el camino exterior</li><li>Vertiente de agua natural en una de las parcelas</li><li>Factibilidad de luz</li><li>El acceso a la playa queda muy cerca</li></ul><p>A 5 o 10 minutos de Achao, con hospital, supermercados, colegios y servicios. A 35 kilómetros del Aeropuerto Mocopulli.</p><p>Se venden las cuatro parcelas juntas.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Parcela",
  currencyId: "UF",
  propertyPrice: 8000,
  highlighted: false,
  createdAt: "2026-11-25T03:00:00.000Z",
  updatedAt: "2026-11-25T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "20000",
    hectares: 2,
    hasElectricity: true,
    hasRunningWater: true,
  },
  attributes: [
    { label: "Venta", value: "Cuatro parcelas juntas, por UF 8.000" },
    { label: "Parcelas", value: "Cuatro de unos 5.000 m² cada una, con rol propio" },
    { label: "Agua", value: "Factibilidad de APR por el camino exterior; vertiente en una parcela" },
    { label: "Luz", value: "Factibilidad" },
    { label: "Vista", value: "Al mar, las islas interiores y la cordillera" },
    { label: "Achao", value: "5 a 10 minutos" },
    { label: "Aeropuerto Mocopulli", value: "35 kilómetros" },
    { label: "Hospital de Achao", value: "1.170 metros" },
    { label: "Comisión", value: "No informada en el aviso" },
  ],
  address: {
    addressPublic: "Putique, Quinchao",
    country: { id: 1, name: "Chile" },
    city: { id: 10206, name: "Quinchao" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-42.49515849501204",
    lng: "-73.45115661621095",
  },
  images: propertyPhotos("119321333", 16),
} satisfies PropertyRecordInput;
