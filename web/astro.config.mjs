import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

const BASE = '/convalor/';

/**
 * En los artículos (.md) los enlaces internos se escriben como "/simulador".
 * Este plugin les antepone el base path, así siguen funcionando al cambiar de dominio.
 */
function remarkBaseLinks() {
  const walk = (node) => {
    if (node.type === 'link' && typeof node.url === 'string' && node.url.startsWith('/') && !node.url.startsWith('//') && !node.url.startsWith(BASE)) {
      node.url = BASE + node.url.slice(1);
    }
    (node.children || []).forEach(walk);
  };
  return (tree) => walk(tree);
}

export default defineConfig({
  site: 'https://publifix.github.io',
  base: BASE,
  markdown: { remarkPlugins: [remarkBaseLinks] },
  trailingSlash: 'never',
  integrations: [sitemap({ filter: (page) => !page.includes('/estilo') })],
  vite: {
    plugins: [tailwindcss()],
  },
  build: {
    assets: '_assets',
  },
});
