import { NextResponse, type NextRequest } from "next/server";

/** sha256 de "display:none": el unico estilo en atributo que se permite (ver style-src). */
const HIDDEN_SEGMENT_STYLE = "sha256-aqNNdDLnnrDOnTNdkJpYlAxKVJtLt9CtFLklmInuUAE=";

/**
 * Filtro grueso: genera el nonce por request y fija la CSP. No autoriza nada (el sitio no tiene area privada).
 * Las demas cabeceras estaticas viven en next.config.ts.
 */
export function proxy(request: NextRequest) {
  const nonce = btoa(crypto.randomUUID());
  const dev = process.env.NODE_ENV === "development";

  const csp = [
    "default-src 'self'",
    // 'strict-dynamic' confia en los scripts que cargan los que llevan nonce (chunks dinamicos como el mapa).
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ""}`,
    // Al transmitir HTML, React envuelve los fragmentos que llegan tarde dentro de un <svg> en
    // `<svg style="display:none">`. 'unsafe-hashes' + el hash de "display:none" permite solo ese atributo exacto.
    `style-src 'self' ${dev ? "'unsafe-inline'" : `'nonce-${nonce}' 'unsafe-hashes' '${HIDDEN_SEGMENT_STYLE}'`}`,
    // Las fotos propias se sirven desde /images (mismo origen). Los dos hosts de teselas son del mapa, que el usuario activa.
    "img-src 'self' blob: data: https://tile.openstreetmap.org https://tile.opentopomap.org https://a.tile.opentopomap.org https://b.tile.opentopomap.org https://c.tile.opentopomap.org",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(dev ? [] : ["upgrade-insecure-requests"]),
  ].join("; ");

  const headers = new Headers(request.headers);
  headers.set("x-nonce", nonce);
  headers.set("Content-Security-Policy", csp);

  const response = NextResponse.next({ request: { headers } });
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  matcher: [
    {
      source: "/((?!api|_next/static|_next/image|images/|favicon.ico|icon.png|apple-icon.png|icon-192.png|icon-512.png|robots.txt|sitemap.xml|manifest.webmanifest).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
