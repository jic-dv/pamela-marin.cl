import { SITE } from "@/shared/constants/site";
import type { Metadata } from "next";
import AppLink from "@/shared/components/core/AppLink";
import { buttonVariants } from "@/shared/components/core/Button";

export const metadata: Metadata = { title: `Página no encontrada | ${SITE.name}`, robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <section aria-labelledby="no-encontrada" className="container-page py-24">
      <h1 id="no-encontrada" className="text-title max-w-xl font-semibold">
        No encontramos esa página
      </h1>
      <p className="mt-4 max-w-lg text-lg text-muted">La propiedad pudo venderse o el enlace cambió. Revisa las propiedades disponibles o escribe a la corredora.</p>
      <AppLink href="/#propiedades" title="Volver al listado de propiedades disponibles" className={buttonVariants({ variant: "primary", size: "lg", className: "mt-8" })}>
        Ver propiedades disponibles
      </AppLink>
    </section>
  );
}
