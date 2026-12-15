import sharp from 'sharp';
import { postVisualSvg, type Estilo, type Paleta } from './visual';

/** Ruido fino (grano) para dar textura de impresión a los visuales. */
function grain(w: number, h: number, seed = 7): Buffer {
  const buf = Buffer.alloc(w * h);
  let s = seed;
  for (let i = 0; i < buf.length; i++) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    buf[i] = 128 + (((s >> 16) & 0xff) - 128) * 0.3;
  }
  return buf;
}

/** Renderiza el visual de un artículo a JPG o WebP. */
export async function renderVisual(opts: { slug: string; estilo?: Estilo; paleta?: Paleta; width: number; height: number; format?: 'jpeg' | 'webp' }): Promise<Buffer> {
  const { width, height, format = 'webp' } = opts;
  const base = await sharp(Buffer.from(postVisualSvg(opts))).png().toBuffer();
  const noise = await sharp(grain(width, height), { raw: { width, height, channels: 1 } }).png().toBuffer();
  const img = sharp(base).composite([{ input: noise, blend: 'soft-light' }]);
  return format === 'jpeg' ? img.jpeg({ quality: 84, mozjpeg: true }).toBuffer() : img.webp({ quality: width <= 800 ? 70 : 76, effort: 6 }).toBuffer();
}
