/* eslint-disable @next/next/no-img-element -- ImageResponse (satori) solo entiende <img> */
import { ImageResponse } from "next/og";
import type { Property } from "@/features/properties/schemas/property";
import { getPropertyFromParam } from "@/features/properties/services/properties";
import { priceSuffix } from "@/features/properties/utils/operation";
import { formatPrice } from "@/shared/lib/format";
import { OG_BACKGROUND, OG_COLORS, OG_SIZE, ogBrand, remoteImage, toJpeg } from "@/shared/lib/og";

type Params = Promise<{ slug: string }>;

const headingOf = (property: Property) => `${property.type.label} en ${property.operation.label.toLowerCase()} en ${property.location.city.label}`;
const priceOf = (property: Property) => [formatPrice(property.price, property.currency), priceSuffix(property.operation.slug)].filter(Boolean).join(" ");

/** El alt describe la misma propiedad que muestra la pagina. */
export async function generateImageMetadata({ params }: { params: Params }) {
  const property = await getPropertyFromParam((await params).slug);
  const alt = property ? `${headingOf(property)}, ${priceOf(property)}: ${property.title}` : "Propiedad no encontrada";
  return [{ id: "ficha", alt, size: OG_SIZE, contentType: "image/jpeg" }];
}

export default async function PropertyOpengraphImage({ params }: { params: Params }) {
  const property = await getPropertyFromParam((await params).slug);
  const cover = property?.images[0]?.src;
  const [brand, photo] = await Promise.all([ogBrand(), cover ? remoteImage(cover, { w: "540", h: "630", q: "80" }) : null]);
  const title = property?.title ?? "";

  const image = new ImageResponse(
    (
      <div style={{ display: "flex", position: "relative", width: "100%", height: "100%", backgroundImage: OG_BACKGROUND, color: OG_COLORS.white }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: photo ? 660 : 1200, height: "100%", padding: "56px 48px 56px 64px" }}>
          {brand}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ fontSize: 30, fontWeight: 600, color: OG_COLORS.gold }}>{property ? headingOf(property) : "Propiedad"}</div>
            <div style={{ fontSize: 46, fontWeight: 700, lineHeight: 1.12 }}>{title.length > 80 ? `${title.slice(0, 77)}...` : title}</div>
          </div>
          <div style={{ display: "flex", fontSize: 54, fontWeight: 700 }}>{property ? priceOf(property) : ""}</div>
        </div>
        {photo ? <img src={photo} width={540} height={630} alt="" /> : null}
        <div style={{ position: "absolute", left: 0, bottom: 0, width: 1200, height: 6, background: OG_COLORS.gold }} />
      </div>
    ),
    OG_SIZE,
  );
  return toJpeg(image);
}
