import { SITE } from "@/shared/constants/site";
import LegalPage from "@/features/legal/components/LegalPage";
import { COOKIES } from "@/features/legal/content";
import { buildMetadata } from "@/shared/lib/seo";

export const metadata = buildMetadata({
  title: `${COOKIES.title} | ${SITE.name}`,
  description: COOKIES.description,
  path: "/cookies",
});

export default function CookiesPage() {
  return <LegalPage document={COOKIES} />;
}
