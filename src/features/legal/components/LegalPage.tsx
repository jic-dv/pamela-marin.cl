import { LEGAL_IS_DRAFT, type LegalDocument } from "@/features/legal/content";
import { formatDate } from "@/shared/lib/format";

export default function LegalPage({ document }: { document: LegalDocument }) {
  return (
    <article className="container-page py-12 md:py-20">
      <header className="max-w-3xl">
        <h1 className="text-title font-semibold">{document.title}</h1>
        <p className="mt-2 text-muted">
          Versión {document.version}, actualizada el {formatDate(`${document.updatedAt}T00:00:00.000Z`)}.
        </p>
        {LEGAL_IS_DRAFT ? (
          <p role="note" className="mt-5 rounded-card border border-edge bg-sunken p-4 text-sm">
            Borrador pendiente de revisión legal. Los datos marcados como por completar deben incorporarse antes de publicar este documento.
          </p>
        ) : null}
      </header>
      <div className="mt-10 max-w-3xl space-y-10">
        {document.sections.map((section, index) => (
          <section key={section.heading} aria-labelledby={`legal-${index}`}>
            <h2 id={`legal-${index}`} className="text-xl font-semibold">
              {section.heading}
            </h2>
            <div className="mt-3 space-y-3 leading-relaxed">
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.items ? (
                <ul className="list-disc space-y-2 pl-6 marker:text-muted">
                  {section.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              ) : null}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
