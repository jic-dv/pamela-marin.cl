import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { HERO } from "@/features/site/content";
import { SITE } from "@/shared/constants/site";

export const alt = `${SITE.name}: ${SITE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/images/logo/logo-marca.png"));

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: 72,
          // Hex equivalentes a los tokens OKLCH (ImageResponse no entiende variables CSS).
          backgroundImage: "linear-gradient(135deg, #13150d 0%, #242815 55%, #666f3d 100%)",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse (satori) solo entiende <img> */}
          <img src={`data:image/png;base64,${logo.toString("base64")}`} width={128} height={112} alt="" />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: 4, color: "#e6bd62" }}>PAMELA MARÍN</div>
            <div style={{ fontSize: 18, letterSpacing: 8, marginTop: 6, color: "#d8d9c8" }}>PROPIEDADES</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, maxWidth: 980, letterSpacing: -2 }}>{`${HERO.title} ${HERO.highlight}`}</div>
          <div style={{ fontSize: 30, color: "#e6bd62" }}>{`WhatsApp ${SITE.phoneDisplay} · ${SITE.hours}`}</div>
        </div>
      </div>
    ),
    size,
  );
}
