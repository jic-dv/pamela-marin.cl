"use client";

/**
 * Si una pagina falla al renderizar en produccion: aviso en español, reintento y la via de contacto.
 * Sin importaciones a proposito: este archivo viaja en el JavaScript inicial de todas las rutas.
 */
export default function PageError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <section aria-labelledby="error-title" className="container-page py-24">
      <h1 id="error-title" className="max-w-xl text-title font-semibold">
        No pudimos cargar esta página
      </h1>
      <p className="mt-4 max-w-lg text-lg text-muted">Puede ser un problema momentáneo. Vuelve a intentarlo y, si sigue ocurriendo, escribe a la corredora.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" title="Cargar la página otra vez" onClick={() => retry()} className="inline-flex min-h-12 items-center rounded-full bg-ink px-7 font-semibold text-on-ink hover:bg-accent">
          Reintentar
        </button>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- tras un fallo conviene recargar el documento */}
        <a href="/#contacto" title="Ver el formulario y los datos de contacto" className="inline-flex min-h-12 items-center rounded-full border border-line px-7 font-semibold text-ink hover:bg-sunken">
          Contactar a la corredora
        </a>
      </div>
    </section>
  );
}
