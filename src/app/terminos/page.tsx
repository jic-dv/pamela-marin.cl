import { SITE } from "@/shared/constants/site";
import LegalPage from "@/features/legal/components/LegalPage";
import { TERMS } from "@/features/legal/content";
import { buildMetadata } from "@/shared/lib/seo";

export const metadata = buildMetadata({
  title: `${TERMS.title} | ${SITE.name}`,
  description: TERMS.description,
  path: "/terminos",
});

export default function TermsPage() {
  return <LegalPage document={TERMS} />;
}
