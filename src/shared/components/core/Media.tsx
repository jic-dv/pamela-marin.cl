import { getImageProps } from "next/image";
import { preload } from "react-dom";

type MediaProps = {
  src: string;
  /** Obligatorio. Usar "" solo en imagenes puramente decorativas. */
  alt: string;
  /** Obligatorio. Texto del tooltip: debe aportar algo distinto de `alt`. */
  title: string;
  width: number;
  height: number;
  sizes: string;
  /** Solo para la imagen del LCP: preload, fetchpriority alta y sin lazy. */
  priority?: boolean;
  className?: string;
};

/**
 * Envoltorio de la optimizacion de imagenes de Next. Usa getImageProps y devuelve un <img> propio
 * porque <Image> agrega un atributo style en el HTML del servidor, incompatible con una CSP sin
 * 'unsafe-inline'. Mantiene srcset (AVIF/WebP), dimensiones explicitas y lazy por defecto.
 */
export default function Media({ src, alt, title, width, height, sizes, priority = false, className }: MediaProps) {
  const { props } = getImageProps({ src, alt, width, height, sizes });
  const { style, ...img } = props;
  void style;

  if (priority) {
    preload(img.src, { as: "image", imageSrcSet: img.srcSet, imageSizes: sizes, fetchPriority: "high" });
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- ver comentario del componente
    <img
      {...img}
      alt={alt}
      title={title}
      className={className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding={priority ? "sync" : "async"}
    />
  );
}
