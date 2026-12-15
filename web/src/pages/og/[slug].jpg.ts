import type { APIRoute, GetStaticPaths } from 'astro';
import sharp from 'sharp';
import { getPosts } from '../../lib/blog';
import { postVisualSvg, pickTone, isDarkTone } from '../../lib/visual';
import logoNeg from '../../assets/logo/convalor-logo-sin-tagline-negativo.svg?raw';
import logoColor from '../../assets/logo/convalor-logo-sin-tagline-color.svg?raw';

/** Imagen para compartir (1200×630) de cada artículo: la misma plasta de degradado + logo. */
export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getPosts();
  return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
};

export const GET: APIRoute = async ({ props }) => {
  const { post } = props as { post: Awaited<ReturnType<typeof getPosts>>[number] };
  const { pillar, tone } = post.data;
  const t = pickTone(post.id, pillar, tone);
  const bg = Buffer.from(postVisualSvg({ slug: post.id, pillar, tone, width: 1200, height: 630 }));
  const { data: logo, info } = await sharp(Buffer.from(isDarkTone(t) ? logoNeg : logoColor), { density: 300 })
    .resize({ width: 340 })
    .png()
    .toBuffer({ resolveWithObject: true });
  const jpg = await sharp(bg)
    .composite([{ input: logo, left: 80, top: 630 - 72 - info.height }])
    .jpeg({ quality: 86, mozjpeg: true })
    .toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
};
