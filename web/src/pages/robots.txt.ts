import type { APIRoute } from 'astro';
import { withBase } from '../lib/url';

/** robots.txt generado con el dominio y base configurados (SITE_URL / BASE_PATH). */
export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(withBase('sitemap-index.xml'), site).href;
  const body = `User-agent: *\nAllow: /\nDisallow: ${withBase('estilo')}\n\nSitemap: ${sitemap}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
