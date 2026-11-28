/* eslint-disable @next/next/no-img-element -- ImageResponse (satori) solo entiende <img> */
import { ImageResponse } from "next/og";
import { HERO } from "@/features/site/content";
import { SITE } from "@/shared/constants/site";
import { OG_BACKGROUND, OG_COLORS, OG_SIZE, ogBrand, portraitImage, remoteImage } from "@/shared/lib/og";

export const alt = `${SITE.agent}, corredora de propiedades: ${HERO.title} ${HERO.highlight}`;
export const size = OG_SIZE;
export const contentType = "image/png";

/** Replica la portada: titular con el destacado en dorado y la corredora sobre el paisaje de Chiloe en arco. */
export default async function OpengraphImage() {
  const [brand, portrait, backdrop] = await Promise.all([ogBrand(), portraitImage(), remoteImage(HERO.backdrop, { w: "440", h: "580", q: "70", blur: "20" })]);

  return new ImageResponse(
    (
      <div style={{ display: "flex", position: "relative", width: "100%", height: "100%", backgroundImage: OG_BACKGROUND, color: OG_COLORS.white }}>
        {backdrop ? (
          <div style={{ display: "flex", position: "absolute", left: 706, top: 50, width: 440, height: 580, borderRadius: "220px 220px 0 0", overflow: "hidden" }}>
            <img src={backdrop} width={440} height={580} alt="" />
            <div style={{ position: "absolute", left: 0, top: 0, width: 440, height: 580, backgroundImage: "linear-gradient(180deg, rgba(58,64,34,0) 45%, rgba(58,64,34,1) 96%)" }} />
          </div>
        ) : null}
        <div style={{ position: "absolute", left: 682, top: 26, width: 488, height: 520, borderRadius: "244px 244px 0 0", border: "2px solid rgba(230,189,98,0.5)", borderBottomWidth: 0 }} />
        <img src={portrait} width={549} height={570} style={{ position: "absolute", left: 652, bottom: 0 }} alt="" />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 700, height: "100%", padding: "56px 0 56px 64px" }}>
          {brand}
          <div style={{ display: "flex", flexDirection: "column", fontSize: 54, fontWeight: 700, lineHeight: 1.14, letterSpacing: -1.5 }}>
            <div>{HERO.title}</div>
            <div style={{ color: OG_COLORS.gold }}>{HERO.highlight}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 20 }}>
            <div style={{ fontSize: 26, color: OG_COLORS.muted }}>{SITE.coverageLabel}</div>
            <div style={{ display: "flex", padding: "16px 32px", borderRadius: 999, background: OG_COLORS.gold, color: OG_COLORS.ink, fontSize: 28, fontWeight: 700 }}>{`WhatsApp ${SITE.phoneDisplay}`}</div>
          </div>
        </div>
        <div style={{ position: "absolute", left: 0, bottom: 0, width: 1200, height: 6, background: OG_COLORS.gold }} />
      </div>
    ),
    size,
  );
}
