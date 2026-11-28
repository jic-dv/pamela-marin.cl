import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getPropertyFromParam } from "@/features/properties/services/properties";
import { priceSuffix } from "@/features/properties/utils/operation";
import { SITE } from "@/shared/constants/site";
import { formatPrice } from "@/shared/lib/format";

export const alt = "Ficha de propiedad";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function PropertyOpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const property = await getPropertyFromParam(slug);
  const heading = property ? `${property.type.label} en ${property.location.city.label}` : "Propiedad";
  const price = property ? [formatPrice(property.price, property.currency), priceSuffix(property.operation.slug)].filter(Boolean).join(" ") : "";
  const title = property?.title ?? "";
  const logo = await readFile(join(process.cwd(), "public/images/logo/logo-marca.png"));

  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: 72, background: "#13150d", color: "#ffffff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 32, fontWeight: 700, color: "#e6bd62" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse (satori) solo entiende <img> */}
          <img src={`data:image/png;base64,${logo.toString("base64")}`} width={96} height={84} alt="" />
          {SITE.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 40, fontWeight: 600, color: "#e6bd62" }}>{heading}</div>
          <div style={{ fontSize: 56, fontWeight: 700, lineHeight: 1.1, maxWidth: 1000 }}>{title.length > 90 ? `${title.slice(0, 87)}...` : title}</div>
        </div>
        <div style={{ display: "flex", fontSize: 64, fontWeight: 700 }}>{price}</div>
      </div>
    ),
    size,
  );
}
