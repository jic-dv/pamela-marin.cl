import "server-only";
import type { LegalDocument } from "@/features/legal/content";
import { SITE } from "@/shared/constants/site";
import { textOgImage } from "@/shared/lib/og";

export const legalOgAlt = (document: LegalDocument) => `${document.title} de ${SITE.name}`;

/** Imagen social de una pagina legal, con el mismo titulo y descripcion que la pagina. */
export function legalOgImage(document: LegalDocument) {
  return textOgImage(document.title, document.description);
}
