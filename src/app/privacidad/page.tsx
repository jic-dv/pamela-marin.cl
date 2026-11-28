import { SITE } from "@/shared/constants/site";
import LegalPage from "@/features/legal/components/LegalPage";
import { PRIVACY } from "@/features/legal/content";
import { buildMetadata } from "@/shared/lib/seo";

export const metadata = buildMetadata({
  title: `${PRIVACY.title} | ${SITE.name}`,
  description: PRIVACY.description,
  path: "/privacidad",
});

export default function PrivacyPage() {
  return <LegalPage document={PRIVACY} />;
}
