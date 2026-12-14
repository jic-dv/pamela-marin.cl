import type { NextConfig } from "next";

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const config: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // Solo para e2e: `CATALOG=mock npm run build` publica el catalogo de ejemplo en vez del real.
  turbopack: process.env.CATALOG === "mock" ? { resolveAlias: { "@/data/properties": "./src/mocks/properties.ts" } } : {},
  images: {
    formats: ["image/avif", "image/webp"],
    // Las fotos de las fichas son propias (public/images/propiedades). Unico host remoto: Unsplash (paisaje de la
    // portada y catalogo de ejemplo de las pruebas).
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-**" }],
  },
  // La imagen social de cada ficha lee su foto del disco: debe viajar con esa funcion.
  outputFileTracingIncludes: { "/propiedades/\\[slug\\]/opengraph-image/**": ["./public/images/propiedades/**/*"] },
  // Una ficha que cambia de titulo cambia de direccion: la anterior redirige para no romper enlaces compartidos.
  async redirects() {
    return [
      {
        source: "/propiedades/parcela-de-5-000-m-con-vista-al-fiordo-en-miradores-de-rilan-castro-118342945",
        destination: "/propiedades/parcelas-con-vista-al-fiordo-de-castro-rilan-118342945",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Imagenes estaticas (el avatar es SVG): sin scripts ni recursos externos. El estilo en linea lo usa el
      // propio renderizador del SVG; la CSP con nonce de las paginas (proxy.ts) no aplica aqui.
      { source: "/images/:path*", headers: [{ key: "Content-Security-Policy", value: "default-src 'none'; style-src 'unsafe-inline'; img-src 'self' data:" }] },
    ];
  },
};

export default config;
