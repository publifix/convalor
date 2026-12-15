import type { APIRoute } from 'astro';
import { withBase } from '../lib/url';

/** Manifiesto de la app web (instalar el sitio en Android/escritorio). Usa el base configurado. */
export const GET: APIRoute = () => {
  const base = withBase('');
  const icon = (file: string, size: number, purpose: string) => ({ src: withBase(file), sizes: `${size}x${size}`, type: 'image/png', purpose });
  const manifest = {
    name: 'Convalor — Préstamos con garantía inmobiliaria',
    short_name: 'Convalor',
    lang: 'es-MX',
    start_url: base,
    scope: base,
    display: 'standalone',
    background_color: '#0A0A0A',
    theme_color: '#0A0A0A',
    icons: [
      icon('icon-192.png', 192, 'any'),
      icon('icon-512.png', 512, 'any'),
      icon('icon-maskable-192.png', 192, 'maskable'),
      icon('icon-maskable-512.png', 512, 'maskable'),
    ],
  };
  return new Response(JSON.stringify(manifest, null, 2), { headers: { 'Content-Type': 'application/manifest+json' } });
};
