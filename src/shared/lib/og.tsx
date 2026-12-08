import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { SITE } from "@/shared/constants/site";

/** Medidas y colores de las imagenes sociales. Hex equivalentes a los tokens (ImageResponse no entiende variables CSS). */
export const OG_SIZE = { width: 1200, height: 630 };
export const OG_COLORS = { ink: "#13150d", forestDeep: "#242815", forest: "#3a4022", gold: "#e6bd62", muted: "#d8d9c8", white: "#ffffff" };
export const OG_BACKGROUND = `linear-gradient(180deg, ${OG_COLORS.ink} 0%, ${OG_COLORS.forestDeep} 46%, ${OG_COLORS.forest} 100%)`;

const dataUrl = (type: string, data: Buffer) => `data:${type};base64,${data.toString("base64")}`;

/** Foto remota incrustada. Si el origen falla o tarda, la imagen social se genera sin ella. */
export async function remoteImage(src: string, params: Record<string, string>): Promise<string | null> {
  const url = new URL(src);
  for (const [key, value] of Object.entries({ ...params, fm: "jpg", fit: "crop" })) url.searchParams.set(key, value);
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(4000) });
    if (!response.ok) return null;
    return dataUrl("image/jpeg", Buffer.from(await response.arrayBuffer()));
  } catch {
    return null;
  }
}

const PHOTOS_URL = "/images/propiedades/";

/**
 * Foto de una ficha recortada a la medida pedida: se lee del disco si es propia, o se pide si es remota. `position`
 * elige que parte se conserva al recortar ("left top" mantiene entera la marca de agua de la esquina).
 */
export async function propertyPhoto(src: string, width: number, height: number, position = "centre"): Promise<string | null> {
  if (!src.startsWith(PHOTOS_URL)) return remoteImage(src, { w: String(width), h: String(height), q: "80" });
  const file = await readFile(join(process.cwd(), "public/images/propiedades", src.slice(PHOTOS_URL.length)));
  return dataUrl("image/jpeg", await sharp(file).resize(width, height, { fit: "cover", position }).jpeg({ quality: 86 }).toBuffer());
}

export async function portraitImage(): Promise<string> {
  return dataUrl("image/png", await readFile(join(process.cwd(), "public/images/pamela-marin/pamela-marin-og.png")));
}

/** Las imagenes con foto pesan demasiado en PNG para la vista previa de WhatsApp: se entregan en JPEG. */
export async function toJpeg(image: ImageResponse): Promise<Response> {
  const jpeg = await sharp(Buffer.from(await image.arrayBuffer())).jpeg({ quality: 84, mozjpeg: true }).toBuffer();
  const headers = new Headers(image.headers);
  headers.set("content-type", "image/jpeg");
  return new Response(new Uint8Array(jpeg), { headers });
}

/** Imagen social de texto (paginas legales y de busqueda), con el mismo titulo y descripcion que la pagina. */
export async function textOgImage(title: string, description: string) {
  const brand = await ogBrand();
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: "56px 64px 72px", backgroundImage: OG_BACKGROUND, borderBottom: `6px solid ${OG_COLORS.gold}`, color: OG_COLORS.white }}>
        {brand}
        <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 1000 }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2 }}>{title}</div>
          <div style={{ fontSize: 30, lineHeight: 1.4, color: OG_COLORS.muted }}>{description}</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}

/** Monograma y nombre, como en la barra superior del sitio. */
export async function ogBrand() {
  const logo = await readFile(join(process.cwd(), "public/images/logo/logo-marca.png"));
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse (satori) solo entiende <img> */}
      <img src={dataUrl("image/png", logo)} width={112} height={98} alt="" />
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: 4, color: OG_COLORS.gold }}>{SITE.shortName.toUpperCase()}</div>
        <div style={{ fontSize: 17, letterSpacing: 8, marginTop: 4, color: OG_COLORS.muted }}>PROPIEDADES</div>
      </div>
    </div>
  );
}
