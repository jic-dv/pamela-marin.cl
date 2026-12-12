import { preload } from "react-dom";
import Gallery, { type GalleryPhoto } from "@/features/properties/components/Gallery";
import StatusBadge from "@/features/properties/components/StatusBadge";
import type { Property } from "@/features/properties/schemas/property";
import { placeLabel } from "@/features/properties/utils/geo";
import Icon, { isIconName } from "@/shared/components/ui/Icon";
import { imageData } from "@/shared/lib/image";

const MAIN_SIZES = "(min-width: 1280px) 800px, (min-width: 1024px) 60vw, 100vw";

/** Prepara en el servidor las tres medidas de cada foto (principal, miniatura y ampliada) y precarga la primera. */
export default function PropertyGallery({ property }: { property: Property }) {
  const photos: GalleryPhoto[] = property.images.map((image, position) => ({
    id: image.id,
    alt: `${property.type.label} en venta en ${placeLabel(property)}: foto ${position + 1} de ${property.images.length}`,
    main: imageData(image.src, 1280, 800, MAIN_SIZES),
    thumb: imageData(image.src, 240, 160, "120px"),
    full: imageData(image.src, 1920, 1280, "100vw"),
  }));

  const first = photos[0];
  if (!first) {
    return (
      <div className="grid aspect-16/10 place-items-center rounded-[2rem] bg-sunken text-muted">
        <Icon name={isIconName(property.type.slug) ? property.type.slug : "casa"} className="size-16" />
      </div>
    );
  }

  // La primera foto es la imagen del LCP.
  preload(first.main.src, { as: "image", imageSrcSet: first.main.srcSet, imageSizes: first.main.sizes, fetchPriority: "high" });

  const gallery = <Gallery photos={photos} title={property.title} />;
  if (property.status === "activa") return gallery;
  return (
    <div className="relative">
      {gallery}
      {/* Sobre la foto principal, sin tapar los clics de la galeria. */}
      <StatusBadge status={property.status} className="pointer-events-none absolute top-4 left-4 z-10 px-4 py-2 text-sm" />
    </div>
  );
}
