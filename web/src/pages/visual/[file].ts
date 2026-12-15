import type { APIRoute, GetStaticPaths } from 'astro';
import { getPosts } from '../../lib/blog';
import { renderVisual } from '../../lib/visual-render';
import type { Estilo, Paleta } from '../../lib/visual';

/** Visuales fijos de secciones del blog (no son artículos). */
const EXTRA: { id: string; estilo: Estilo; paleta: Paleta }[] = [
  { id: 'blog-hero', estilo: 'geometrico', paleta: 'laguna' },
  { id: 'pilar-aprende', estilo: 'arcos', paleta: 'menta' },
  { id: 'pilar-asi-funciona', estilo: 'geometrico', paleta: 'cielo' },
  { id: 'pilar-voces-reales', estilo: 'esferas', paleta: 'arena' },
  { id: 'pilar-detras-de-convalor', estilo: 'aurora', paleta: 'noche' },
];

/** Visual de cada artículo en dos tamaños: /visual/<slug>.webp (1600×900) y /visual/<slug>-sm.webp (800×500). */
export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getPosts();
  const items = [
    ...posts.map((post) => ({ id: post.id, estilo: post.data.estilo, paleta: post.data.paleta })),
    ...EXTRA,
  ];
  return items.flatMap((item) => [
    { params: { file: `${item.id}.webp` }, props: { item, width: 1600, height: 900 } },
    { params: { file: `${item.id}-sm.webp` }, props: { item, width: 800, height: 500 } },
    { params: { file: `${item.id}-xs.webp` }, props: { item, width: 480, height: 300 } },
  ]);
};

export const GET: APIRoute = async ({ props }) => {
  const { item, width, height } = props as { item: { id: string; estilo?: Estilo; paleta?: Paleta }; width: number; height: number };
  const buf = await renderVisual({ slug: item.id, estilo: item.estilo, paleta: item.paleta, width, height, format: 'webp' });
  return new Response(new Uint8Array(buf), { headers: { 'Content-Type': 'image/webp' } });
};
