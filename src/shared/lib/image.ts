import { getImageProps } from "next/image";

/** Atributos serializables de una imagen optimizada, para pasarlos de un Server Component a uno de cliente. */
export type ImageData = { src: string; srcSet: string | undefined; sizes?: string; width: number; height: number };

/** Deben coincidir con scripts/make-image-sizes.mjs; 1600 es el ancho maximo de los originales. */
const SIZES = [384, 640, 1080];
const ORIGINAL = 1600;

/**
 * Las WebP propias usan los tamanos generados en el build, sin la optimizacion de Vercel (tiene cuota y al agotarse
 * responde 402). El resto (Unsplash y archivos no WebP) sigue con la optimizacion de Next.
 * Sin `sizes` se toma el ancho pedido.
 */
export function imageData(src: string, width: number, height: number, sizes?: string): ImageData {
  if (src.startsWith("/images/") && src.endsWith(".webp")) {
    const path = src.slice("/images/".length);
    const srcSet = [...SIZES.map((size) => `/images/opt/${size}/${path} ${size}w`), `${src} ${ORIGINAL}w`].join(", ");
    return { src, srcSet, sizes: sizes ?? `${width}px`, width, height };
  }
  const { props } = getImageProps({ src, alt: "", width, height, sizes });
  return { src: props.src, srcSet: props.srcSet, sizes, width, height };
}
