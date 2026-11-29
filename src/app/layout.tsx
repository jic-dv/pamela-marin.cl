import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { connection } from "next/server";
import type { ReactNode } from "react";
import { getCollections } from "@/features/seo/services";
import ContactDock from "@/features/site/components/ContactDock";
import Footer from "@/features/site/components/Footer";
import Header from "@/features/site/components/Header";
import RevealObserver from "@/shared/components/ui/RevealObserver";
import { SITE } from "@/shared/constants/site";
import { env } from "@/shared/lib/env";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(env.SITE_URL),
  title: { default: `Propiedades en venta en Chiloé | ${SITE.name}`, template: "%s" },
  applicationName: SITE.name,
  authors: [{ name: SITE.agent }],
  creator: SITE.agent,
  publisher: SITE.name,
  formatDetection: { telephone: false, email: false, address: false },
  // Produccion indexable; local y previews con noindex (ALLOW_INDEXING).
  robots: env.ALLOW_INDEXING ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { siteName: SITE.name, locale: "es_CL", type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#13150d",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  // Con CSP por nonce toda ruta debe renderizarse por request; si no, el HTML no llevaria el nonce.
  await connection();
  const searches = (await getCollections()).map(({ collection }) => ({ href: `/${collection.slug}`, label: collection.label, title: collection.h1 }));

  return (
    <html lang="es-CL" className={manrope.variable}>
      <body id="top">
        <a href="#contenido" title="Ir directo al contenido principal de la página" className="hx-skip">
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer searches={searches} />
        <ContactDock />
        <RevealObserver />
      </body>
    </html>
  );
}
