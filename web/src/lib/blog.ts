import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export const PILLAR_META = {
  aprende: { label: 'Aprende', desc: 'Finanzas y garantía inmobiliaria, explicadas sin letras chiquitas.' },
  'asi-funciona': { label: 'Así funciona', desc: 'El proceso, los requisitos y los tiempos, paso a paso.' },
  'voces-reales': { label: 'Voces reales', desc: 'Casos y decisiones de personas como tú.' },
  'detras-de-convalor': { label: 'Detrás de Convalor', desc: 'Nuestra gente, nuestra forma de trabajar y Querétaro.' },
} as const;

export type PillarKey = keyof typeof PILLAR_META;

/** Artículos publicados (sin borradores ni fechas futuras), del más nuevo al más viejo. */
export async function getPosts(): Promise<Post[]> {
  const now = new Date();
  const posts = await getCollection('blog', ({ data }) => !data.draft && data.pubDate <= now);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function readingMinutes(body: string | undefined): number {
  const words = (body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(d: Date): string {
  return new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
}

/** Relacionados: mismo pilar primero, luego etiquetas en común. */
export function related(post: Post, all: Post[], n = 3): Post[] {
  const score = (p: Post) =>
    (p.data.pillar === post.data.pillar ? 2 : 0) + p.data.tags.filter((t) => post.data.tags.includes(t)).length;
  return all
    .filter((p) => p.id !== post.id)
    .sort((a, b) => score(b) - score(a) || b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
    .slice(0, n);
}
