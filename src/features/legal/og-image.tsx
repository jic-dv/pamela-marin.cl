import "server-only";
import { ImageResponse } from "next/og";
import type { LegalDocument } from "@/features/legal/content";
import { SITE } from "@/shared/constants/site";
import { OG_BACKGROUND, OG_COLORS, OG_SIZE, ogBrand } from "@/shared/lib/og";

export const legalOgAlt = (document: LegalDocument) => `${document.title} de ${SITE.name}`;

/** Imagen social de una pagina legal, con el mismo titulo y descripcion que la pagina. */
export async function legalOgImage(document: LegalDocument) {
  const brand = await ogBrand();
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: "56px 64px 72px", backgroundImage: OG_BACKGROUND, borderBottom: `6px solid ${OG_COLORS.gold}`, color: OG_COLORS.white }}>
        {brand}
        <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 1000 }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2 }}>{document.title}</div>
          <div style={{ fontSize: 30, lineHeight: 1.4, color: OG_COLORS.muted }}>{document.description}</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
