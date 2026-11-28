import { getImageProps } from "next/image";

/** Atributos serializables de una imagen optimizada, para pasarlos de un Server Component a uno de cliente. */
export type ImageData = { src: string; srcSet: string | undefined; sizes?: string; width: number; height: number };

/**
 * Misma optimizacion que `Media` (AVIF/WebP y srcset) sin enviar `next/image` al navegador. Sin `sizes` el srcset
 * trae solo 1x y 2x, mas liviano cuando se mandan muchas imagenes.
 */
export function imageData(src: string, width: number, height: number, sizes?: string): ImageData {
  const { props } = getImageProps({ src, alt: "", width, height, sizes });
  return { src: props.src, srcSet: props.srcSet, sizes, width, height };
}
