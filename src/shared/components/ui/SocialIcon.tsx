import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6";
import type { SITE } from "@/shared/constants/site";

const ICONS = { facebook: FaFacebookF, instagram: FaInstagram, tiktok: FaTiktok };

/**
 * Iconos de redes sociales. Van aparte de `Icon` porque solo los usa el pie (servidor): asi no pesan en el
 * JavaScript del navegador.
 */
export default function SocialIcon({ name, className }: { name: (typeof SITE.social)[number]["icon"]; className?: string }) {
  const Component = ICONS[name];
  return <Component aria-hidden="true" focusable="false" className={className} />;
}
