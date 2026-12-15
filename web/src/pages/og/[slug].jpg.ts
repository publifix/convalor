import type { APIRoute, GetStaticPaths } from 'astro';
import sharp from 'sharp';
import { getPosts } from '../../lib/blog';
import { pickVisual, isDarkPalette } from '../../lib/visual';
import { renderVisual } from '../../lib/visual-render';
import logoNeg from '../../assets/logo/convalor-logo-sin-tagline-negativo.svg?raw';
import logoColor from '../../assets/logo/convalor-logo-sin-tagline-color.svg?raw';

/** Imagen para compartir (1200×630) de cada artículo: el mismo visual + logo sobre una placa. */
export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getPosts();
  return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
};

export const GET: APIRoute = async ({ props }) => {
  const { post } = props as { post: Awaited<ReturnType<typeof getPosts>>[number] };
  const { estilo, paleta } = post.data;
  const v = pickVisual(post.id, estilo, paleta);
  const bg = await renderVisual({ slug: post.id, estilo, paleta, width: 1200, height: 630, format: 'jpeg' });
  // Placa sólida detrás del logo para que se lea sobre cualquier composición.
  const dark = isDarkPalette(v.paleta);
  const { data: logo, info } = await sharp(Buffer.from(dark ? logoNeg : logoColor), { density: 300 })
    .resize({ width: 300 })
    .png()
    .toBuffer({ resolveWithObject: true });
  const padX = 40, padY = 30;
  const pw = info.width + padX * 2, ph = info.height + padY * 2;
  const plate = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${pw}" height="${ph}"><rect width="${pw}" height="${ph}" rx="24" fill="${dark ? '#0A0A0A' : '#FFFFFF'}"/></svg>`);
  const left = 64, top = 630 - 64 - ph;
  const jpg = await sharp(bg)
    .composite([
      { input: plate, left, top },
      { input: logo, left: left + padX, top: top + padY },
    ])
    .jpeg({ quality: 86, mozjpeg: true })
    .toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
};
