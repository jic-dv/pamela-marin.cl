"use client";

import { SITE } from "@/shared/constants/site";
import "./globals.css";

/**
 * Ultima red: reemplaza al layout completo si este falla, por eso define su propio documento y carga los estilos.
 */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang={SITE.locale}>
      <body>
        <title>{`Error al cargar | ${SITE.name}`}</title>
        <main className="container-page py-24">
          <h1 className="max-w-xl text-title font-semibold">El sitio no pudo cargar</h1>
          <p className="mt-4 max-w-lg text-lg text-muted">
            Vuelve a intentarlo en unos segundos. También puedes escribir a {SITE.email} o al {SITE.phoneDisplay}.
          </p>
          <button type="button" title="Cargar el sitio otra vez" onClick={() => retry()} className="mt-8 inline-flex min-h-12 items-center rounded-full bg-ink px-7 font-semibold text-on-ink">
            Reintentar
          </button>
        </main>
      </body>
    </html>
  );
}
