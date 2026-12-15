import { preload } from "react-dom";
import { imageData } from "@/shared/lib/image";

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
 * <img> propio con los tamanos de `imageData`: <Image> agrega un atributo style en el HTML del servidor,
 * incompatible con una CSP sin 'unsafe-inline'. Mantiene srcset, dimensiones explicitas y lazy por defecto.
 */
export default function Media({ src, alt, title, width, height, sizes, priority = false, className }: MediaProps) {
  const img = imageData(src, width, height, sizes);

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
