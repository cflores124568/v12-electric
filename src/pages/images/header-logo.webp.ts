import { resolve } from "node:path";
import sharp from "sharp";
import { business } from "../../data/business.mjs";

// Astro prerenders this once. The header is about 120 CSS pixels wide at desktop size.
export async function GET() {
  const logo = await sharp(resolve("public", "." + business.logos.light))
    .resize({ width: 384, withoutEnlargement: true })
    .webp({ lossless: true })
    .toBuffer();
  return new Response(new Uint8Array(logo), { headers: { "Content-Type": "image/webp" } });
}
