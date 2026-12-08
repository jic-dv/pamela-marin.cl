import { getPropertyFromParam } from "@/features/properties/services/properties";
import { isShareFormat, shareImage } from "@/features/properties/services/share-image";

type Params = Promise<{ slug: string; formato: string }>;

/** Imagen de la ficha para redes: /propiedades/<slug>/compartir/historia.jpg o /publicacion.jpg. */
export async function GET(_request: Request, { params }: { params: Params }) {
  const { slug, formato } = await params;
  const format = formato.replace(/\.jpg$/, "");
  const property = isShareFormat(format) && formato.endsWith(".jpg") ? await getPropertyFromParam(slug) : null;
  if (!property || !isShareFormat(format)) return new Response("No encontrado", { status: 404 });

  const response = await shareImage(property, format);
  const headers = new Headers(response.headers);
  headers.set("content-disposition", `inline; filename="pamela-marin-${property.id}-${format}.jpg"`);
  // Cambia solo cuando cambia la ficha o se publica una version nueva del sitio.
  headers.set("cache-control", "public, max-age=3600, s-maxage=86400");
  return new Response(response.body, { status: 200, headers });
}
