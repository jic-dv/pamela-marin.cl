/**
 * Fotos propias de una ficha, ya optimizadas en public/images/propiedades/<codigo>/NN.webp
 * (`node scripts/import-property-photos.mjs`). Se numeran desde 01 en el orden de la galeria: la primera es la portada.
 */
export function propertyPhotos(code: string, count: number) {
  return Array.from({ length: count }, (_, index) => ({
    id: String(index + 1),
    path: `/images/propiedades/${code}/${String(index + 1).padStart(2, "0")}.webp`,
    number: index + 1,
  }));
}
