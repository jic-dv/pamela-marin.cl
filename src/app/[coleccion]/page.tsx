import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/features/properties/components/Breadcrumbs";
import PropertyCard from "@/features/properties/components/PropertyCard";
import { summarize } from "@/features/seo/collections";
import { buildCollectionJsonLd } from "@/features/seo/json-ld";
import { getCollection, getCollections } from "@/features/seo/services";
import AppLink from "@/shared/components/core/AppLink";
import { buttonVariants } from "@/shared/components/core/Button";
import JsonLd from "@/shared/components/core/JsonLd";
import Icon from "@/shared/components/ui/Icon";
import { SITE, whatsappUrl } from "@/shared/constants/site";
import { buildMetadata } from "@/shared/lib/seo";
import { getUfQuote } from "@/shared/lib/uf";

type PageProps = { params: Promise<{ coleccion: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const result = await getCollection((await params).coleccion);
  if (!result) return { title: "Página no encontrada", robots: { index: false, follow: false } };
  const { slug, title, description, keywords } = result.collection;
  return buildMetadata({ title, description, path: `/${slug}`, keywords });
}

/** Pagina de busqueda (ej. "/terrenos-en-chiloe"): texto propio, resumen del inventario y todas sus fichas. */
export default async function CollectionPage({ params }: PageProps) {
  const result = await getCollection((await params).coleccion);
  if (!result) notFound();

  const { collection, properties } = result;
  const [quote, all] = await Promise.all([getUfQuote(), getCollections()]);
  const uf = quote?.value ?? null;
  const others = all.filter((item) => item.collection.slug !== collection.slug);

  return (
    <>
      <JsonLd data={buildCollectionJsonLd(result)} />
      <div className="bg-linear-to-b from-deep to-canvas pt-5 pb-8">
        <div className="container-page">
          <Breadcrumbs current={collection.label} icon={collection.icon} />
          <header className="mt-7 max-w-3xl">
            <h1 className="hx-rise text-title font-semibold">{collection.h1}</h1>
            {collection.intro.map((paragraph) => (
              <p key={paragraph} className="hx-rise mt-4 text-lg text-muted [--hx-delay:90ms]">
                {paragraph}
              </p>
            ))}
            <p className="hx-rise mt-4 font-semibold [--hx-delay:140ms]">{summarize(properties)}</p>
          </header>
        </div>
      </div>

      <section aria-labelledby="resultados-title" className="container-page pb-16">
        <h2 id="resultados-title" className="text-2xl font-semibold">
          {collection.label} disponibles
        </h2>
        <ul data-reveal className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {properties.map((property) => (
            <li key={property.id}>
              <PropertyCard property={property} uf={uf} />
            </li>
          ))}
        </ul>
        <AppLink
          href={whatsappUrl(`Hola ${SITE.agentFirstName}, vi la página "${collection.label}" y quiero consultar.`)}
          title="Escribir por WhatsApp sobre estas propiedades, en una pestaña nueva"
          target="_blank"
          className={buttonVariants({ variant: "primary", size: "lg", className: "group mt-10 max-sm:w-full" })}
        >
          <Icon name="whatsapp" className="hx-wiggle size-5" />
          Consultar por WhatsApp
        </AppLink>
      </section>

      {others.length > 0 ? (
        <nav aria-label="Otras búsquedas" className="border-t border-line bg-sunken py-14">
          <div className="container-page">
            <h2 className="text-2xl font-semibold">Otras búsquedas en el sur de Chile</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {others.map((item) => (
                <li key={item.collection.slug}>
                  <AppLink href={`/${item.collection.slug}`} title={item.collection.h1} className={buttonVariants({ variant: "outline", size: "md" })}>
                    {item.collection.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      ) : null}
    </>
  );
}
