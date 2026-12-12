/* eslint-disable @next/next/no-img-element -- ImageResponse (satori) solo entiende <img> */
import "server-only";
import { ImageResponse } from "next/og";
import type { Property } from "@/features/properties/schemas/property";
import { getFactItems } from "@/features/properties/utils/facts";
import { placeLabel } from "@/features/properties/utils/geo";
import { priceSuffix } from "@/features/properties/utils/operation";
import { SITE } from "@/shared/constants/site";
import { formatPrice } from "@/shared/lib/format";
import { OG_COLORS, ogBrand, propertyPhoto, toJpeg } from "@/shared/lib/og";
import { absoluteUrl } from "@/shared/lib/seo";

/** Formatos para redes: historia (estados de WhatsApp, historias de Instagram y Facebook) y publicacion (feed 4:5). */
export const SHARE_FORMATS = {
  historia: { width: 1080, height: 1920, photo: 1180 },
  publicacion: { width: 1080, height: 1350, photo: 720 },
} as const;
export type ShareFormat = keyof typeof SHARE_FORMATS;

export const isShareFormat = (value: string): value is ShareFormat => value in SHARE_FORMATS;

const RED = "#c0392b";

/** Corta en limite de palabra, para que el titulo no se salga de sus lineas. */
function clip(text: string, max: number): string {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).replace(/\s+\S*$/, "")}...`;
}

function Pill({ children, background, color, border }: { children: string; background: string; color: string; border?: string }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        padding: "10px 26px",
        borderRadius: 999,
        background,
        color,
        fontSize: 30,
        fontWeight: 700,
        letterSpacing: 1,
        border: border ?? "none",
      }}
    >
      {children}
    </div>
  );
}

/**
 * Imagen lista para compartir en redes: la foto principal arriba (recortada sin cortar la marca de agua) y abajo los
 * datos que deciden, con la marca y los datos de contacto. En la historia, lo importante queda fuera de las zonas que
 * tapan los controles de Instagram y WhatsApp (arriba y abajo).
 */
export async function shareImage(property: Property, format: ShareFormat): Promise<Response> {
  const size = SHARE_FORMATS[format];
  const story = format === "historia";
  const cover = property.images[0]?.src;
  const [brand, photo] = await Promise.all([ogBrand(), cover ? propertyPhoto(cover, size.width, size.photo, "left top") : null]);

  const price = formatPrice(property.price, property.currency);
  const suffix = priceSuffix(property.operation.slug);
  const facts = getFactItems(property)
    .slice(0, 3)
    .map((fact) => fact.text);
  const domain = new URL(absoluteUrl("/")).host.replace(/^www\./, "");
  const pad = story ? 84 : 64;

  const image = new ImageResponse(
    <div
      style={{
        display: "flex",
        position: "relative",
        width: size.width,
        height: size.height,
        background: OG_COLORS.ink,
        color: OG_COLORS.white,
      }}
    >
      {photo ? <img src={photo} width={size.width} height={size.photo} alt="" style={{ position: "absolute", top: 0, left: 0 }} /> : null}
      {/* Fundido de la foto al fondo, para que el texto se lea sobre cualquier imagen. */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: size.photo - (story ? 520 : 300),
          width: size.width,
          height: story ? 520 : 300,
          backgroundImage: `linear-gradient(180deg, rgba(19,21,13,0) 0%, rgba(19,21,13,0.75) 55%, ${OG_COLORS.ink} 100%)`,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: pad,
          right: pad,
          top: 0,
          bottom: story ? 300 : 52,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: story ? 30 : 22,
          }}
        >
          <div style={{ display: "flex", gap: 16 }}>
            {property.status !== "activa" ? (
              <Pill background={property.status === "vendida" ? OG_COLORS.ink : RED} color={property.status === "vendida" ? OG_COLORS.gold : OG_COLORS.white} border={property.status === "vendida" ? `2px solid ${OG_COLORS.gold}` : undefined}>
                {property.status.toUpperCase()}
              </Pill>
            ) : null}
            <Pill background={OG_COLORS.gold} color={OG_COLORS.ink}>
              {property.operation.label.toUpperCase()}
            </Pill>
            <Pill background="rgba(255,255,255,0.12)" color={OG_COLORS.white} border="2px solid rgba(255,255,255,0.35)">
              {property.type.label}
            </Pill>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: story ? 66 : 54,
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: -1,
            }}
          >
            {clip(property.title, story ? 78 : 64)}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontSize: story ? 36 : 30,
              color: OG_COLORS.muted,
            }}
          >
            <div
              style={{
                display: "flex",
                width: 16,
                height: 16,
                borderRadius: 999,
                background: OG_COLORS.gold,
              }}
            />
            {placeLabel(property)}, {property.location.region}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 18,
              marginTop: story ? 10 : 4,
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: story ? 104 : 84,
                fontWeight: 700,
                color: OG_COLORS.gold,
                letterSpacing: -2,
              }}
            >
              {price}
            </div>
            {suffix ? (
              <div
                style={{
                  display: "flex",
                  fontSize: story ? 40 : 34,
                  color: OG_COLORS.muted,
                }}
              >
                {suffix}
              </div>
            ) : null}
          </div>
          {facts.length > 0 ? (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
              {facts.map((fact) => (
                <div
                  key={fact}
                  style={{
                    display: "flex",
                    padding: "12px 26px",
                    borderRadius: 999,
                    border: "2px solid rgba(230,189,98,0.55)",
                    fontSize: story ? 32 : 28,
                    fontWeight: 600,
                  }}
                >
                  {fact}
                </div>
              ))}
            </div>
          ) : null}
        </div>

        {/* Marca y contacto: en la historia, por encima de la barra de respuesta de Instagram. */}
        <div
          style={{
            marginTop: story ? 64 : 40,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: story ? 36 : 28,
            borderTop: "2px solid rgba(230,189,98,0.45)",
          }}
        >
          {brand}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: 8,
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: story ? 32 : 28,
                fontWeight: 700,
                color: OG_COLORS.white,
              }}
            >
              {domain}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: story ? 30 : 26,
                color: OG_COLORS.muted,
              }}
            >
              WhatsApp {SITE.phoneDisplay}
            </div>
          </div>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          width: size.width,
          height: 10,
          background: OG_COLORS.gold,
        }}
      />
    </div>,
    { width: size.width, height: size.height },
  );
  return toJpeg(image);
}
