type JsonLdProps = { data: Record<string, unknown> | Record<string, unknown>[] };

/**
 * Datos estructurados. Unico uso permitido de dangerouslySetInnerHTML: el JSON se serializa y se escapa "<"
 * para que ningun valor pueda cerrar la etiqueta <script>.
 */
export default function JsonLd({ data }: JsonLdProps) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
