import { getCollection } from "@/features/seo/services";
import { SITE } from "@/shared/constants/site";
import { OG_SIZE, textOgImage } from "@/shared/lib/og";

type Params = Promise<{ coleccion: string }>;

export async function generateImageMetadata({ params }: { params: Params }) {
  const result = await getCollection((await params).coleccion);
  const alt = result ? `${result.collection.h1} - ${SITE.name}` : SITE.name;
  return [{ id: "coleccion", alt, size: OG_SIZE, contentType: "image/png" }];
}

export default async function CollectionOpengraphImage({ params }: { params: Params }) {
  const result = await getCollection((await params).coleccion);
  return textOgImage(result?.collection.h1 ?? SITE.name, result?.collection.description ?? SITE.tagline);
}
