// Desde public/images/logo/logo.png genera: el logo completo y el monograma (sin el nombre) en WebP, favicon.ico,
// icon, apple-icon e iconos PWA sobre negro. Uso: node scripts/make-logo-assets.mjs
import sharp from "sharp";
import { writeFileSync } from "node:fs";

const toPath = (relative) => new URL(relative, import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const SOURCE = toPath("../public/images/logo/logo.png");
const INK = "#13150d";

// Logo sin margenes transparentes.
const full = await sharp(SOURCE).trim({ threshold: 10 }).png().toBuffer();
const { data, info } = await sharp(full).ensureAlpha().raw().toBuffer({ resolveWithObject: true });

/** Primera franja casi vacia bajo las olas: ahi empieza el nombre escrito, que el monograma no lleva. */
function textStart() {
  for (let y = Math.round(info.height * 0.7); y < Math.round(info.height * 0.92); y += 1) {
    let opaque = 0;
    for (let x = 0; x < info.width; x += 1) if (data[(y * info.width + x) * 4 + 3] > 100) opaque += 1;
    if (opaque === 0) return y;
  }
  throw new Error("No se encontro la separacion entre el monograma y el nombre");
}
const cut = textStart();
const mark = await sharp(await sharp(full).extract({ left: 0, top: 0, width: info.width, height: cut }).png().toBuffer())
  .trim({ threshold: 10 })
  .png()
  .toBuffer();

await sharp(full).resize({ width: 720 }).webp({ quality: 92 }).toFile(toPath("../public/images/logo/logo-completo.webp"));
await sharp(mark).resize({ width: 320 }).webp({ quality: 92 }).toFile(toPath("../public/images/logo/logo-marca.webp"));
// PNG para las imagenes Open Graph (ImageResponse no lee WebP).
await sharp(mark).resize({ width: 320 }).png({ compressionLevel: 9 }).toFile(toPath("../public/images/logo/logo-marca.png"));

/** Monograma centrado sobre negro. `inset` deja la zona segura que piden los iconos maskable. */
async function icon(size, inset, radius = 0) {
  const inner = Math.round(size * (1 - inset * 2));
  const art = await sharp(mark).resize({ width: inner, height: inner, fit: "inside" }).png().toBuffer();
  const background = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${size * radius}" fill="${INK}"/></svg>`);
  return sharp(background).composite([{ input: art, gravity: "centre" }]).png({ compressionLevel: 9 }).toBuffer();
}

/** ICO con PNG embebidos (valido en todos los navegadores actuales). */
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + images.length * 16;
  const entries = images.map(({ size, data: png }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size, 0);
    entry.writeUInt8(size, 1);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(png.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += png.length;
    return entry;
  });
  return Buffer.concat([header, ...entries, ...images.map((image) => image.data)]);
}

writeFileSync(toPath("../src/app/icon.png"), await icon(512, 0.1, 0.22));
writeFileSync(toPath("../src/app/apple-icon.png"), await icon(180, 0.1));
writeFileSync(toPath("../public/icon-192.png"), await icon(192, 0.18));
writeFileSync(toPath("../public/icon-512.png"), await icon(512, 0.18));
writeFileSync(toPath("../public/favicon.ico"), ico([{ size: 16, data: await icon(16, 0.02, 0.18) }, { size: 32, data: await icon(32, 0.04, 0.18) }, { size: 48, data: await icon(48, 0.06, 0.18) }]));

const markMeta = await sharp(toPath("../public/images/logo/logo-marca.webp")).metadata();
const fullMeta = await sharp(toPath("../public/images/logo/logo-completo.webp")).metadata();
console.log(`monograma ${markMeta.width}x${markMeta.height}, completo ${fullMeta.width}x${fullMeta.height}, corte en y=${cut}`);
