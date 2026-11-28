// Genera el retrato en PNG para la imagen social (ImageResponse no lee WebP) desde el retrato sin fondo.
// La base se difumina como en la portada. Uso: node scripts/make-og-assets.mjs
import sharp from "sharp";

const toPath = (relative) => new URL(relative, import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");

const portrait = await sharp(toPath("../public/images/pamela-marin/pamela-marin.webp")).resize({ height: 570 }).png().toBuffer();
const { width, height } = await sharp(portrait).metadata();
const fade = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0.78" stop-color="#000"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect width="100%" height="100%" fill="url(#g)"/></svg>`,
);
await sharp(portrait)
  .composite([{ input: fade, blend: "dest-in" }])
  .png({ palette: true, quality: 90 })
  .toFile(toPath("../public/images/pamela-marin/pamela-marin-og.png"));
console.log(`retrato social listo: ${width}x${height}`);
