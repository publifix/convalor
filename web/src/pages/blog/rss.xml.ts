import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../../lib/blog';
import { withBase } from '../../lib/url';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: 'Aprende · Blog de Convalor',
    description: 'Finanzas claras y préstamos con garantía, sin letras chiquitas.',
    site: new URL(withBase(''), context.site).href,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.pubDate,
      link: withBase(`blog/${p.id}`),
      categories: [p.data.pillar, ...p.data.tags],
    })),
    customData: '<language>es-mx</language>',
  });
}
