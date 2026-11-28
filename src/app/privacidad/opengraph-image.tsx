import { PRIVACY } from "@/features/legal/content";
import { legalOgAlt, legalOgImage } from "@/features/legal/og-image";
import { OG_SIZE } from "@/shared/lib/og";

export const alt = legalOgAlt(PRIVACY);
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return legalOgImage(PRIVACY);
}
