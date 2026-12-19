import type { PropertyRecordInput } from "@/features/properties/schemas/property-record";
import { propertyPhotos } from "./photos";

/**
 * Ficha KP627948. Origen: sitio de la corredora en KiteProp (leida el 19-12-2026). La ubicacion es la del mapa del
 * origen. El origen la clasifica como "Casas" y no declara comision en porcentaje: dice "Sin comision para el
 * comprador". Los "Ambientes: 4" del detalle no calzan con la descripcion (cocina, living, dos comedores, bodega y
 * cuatro dormitorios) y no se publican. No dice si los 180 m2 son el total de los tres pisos.
 * https://pamelamarin58.kitepropcrm.com/site/properties/627948/8-hectareas-con-casa-vista-al-mar-ancud-chiloe
 * Fotos: public/images/propiedades/627948 (10, sin repetidas).
 */
export const property627948 = {
  id: "627948",
  reference: "KP627948",
  propertyTitle: "8 hectáreas con casa de 4 dormitorios y vista al mar en Pullihue, Ancud, Chiloé",
  propertyDescription:
    "<p>Campo de 8 hectáreas en el sector Pullihue, comuna de Ancud, Chiloé, con vista al mar, privacidad y entorno natural.</p><p>El terreno suma 80.000 m², de los cuales 6 hectáreas son de bosque nativo. Tiene árboles frutales diversos, fácil acceso y un proyecto apícola activo con colmenas.</p><p>La vivienda tiene 180 m², está lista para habitar, se distribuye en tres pisos y tiene terminaciones en madera y terraza.</p><ul><li>Primer piso: cocina, living, dos comedores, baño y bodega</li><li>Segundo piso: cuatro dormitorios y un baño completo</li><li>Tercer piso: espacio abierto sin divisiones interiores</li></ul><p>En Ancud y sus alrededores se encuentran atractivos como el Fuerte Ahui, la playa Chaumán, el Faro Corona y las pingüineras. La propiedad sirve para uso residencial, turístico, agrícola o apícola. Documentación al día.</p>",
  typeOfOperationId: "Venta",
  typeOfPropertyId: "Casa",
  currencyId: "CLP",
  propertyPrice: 587000000,
  highlighted: false,
  createdAt: "2026-12-19T03:00:00.000Z",
  updatedAt: "2026-12-19T03:00:00.000Z",
  propertyStatus: { id: "4", name: "Activa" },
  characteristics: {
    surface: "80000",
    constructedSurface: "180",
    numberOfFloors: "3",
    bedrooms: "4",
    bathrooms: "2",
    geography: "Bosque nativo y vista al mar",
    hasKitchen: true,
    hasDiningRoom: true,
    hasLivingRoom: true,
  },
  attributes: [
    { label: "Venta", value: "Precio de venta $587.000.000" },
    { label: "Terreno", value: "80.000 m² (8 hectáreas)" },
    { label: "Bosque nativo", value: "6 hectáreas" },
    { label: "Árboles frutales", value: "Diversos" },
    { label: "Proyecto apícola", value: "Activo, con colmenas" },
    { label: "Vivienda", value: "180 m² en tres pisos, con terminaciones en madera y terraza" },
    { label: "Comedores", value: "2" },
    { label: "Bodega", value: "Sí" },
    { label: "Documentación", value: "Al día" },
    { label: "Comisión", value: "Sin comisión para el comprador" },
  ],
  address: {
    addressPublic: "Pullihue",
    country: { id: 1, name: "Chile" },
    city: { id: 10213, name: "Ancud" },
    state: { id: 10, name: "Los Lagos" },
    lat: "-41.8201758",
    lng: "-73.9886742",
  },
  images: propertyPhotos("627948", 10),
} satisfies PropertyRecordInput;
