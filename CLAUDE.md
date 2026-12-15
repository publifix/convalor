# CONVALOR · sitio web

- Sitio en `web/` (Astro + Tailwind 4). Build: `cd web && npm ci && npm run build`.
- Se publica en GitHub Pages (`/convalor/`) con cada push a `main` y a ramas `claude/**`.
- Sistema de diseño: tokens en `web/src/styles/global.css`, componentes en
  `web/src/components/ui/`, referencia viva en `/estilo`.
- Contenido de páginas: `web/src/data/content.ts`. Constantes (WhatsApp, menú): `web/src/lib/constants.ts`.
- **Blog:** artículos en `web/src/content/blog/*.md` (esquema en `web/src/content.config.ts`).
  Calendario y temas en `contenido/matriz-temas.md`; piezas para redes en `contenido/redes/`.
  Para "redacta el siguiente artículo" sigue `.claude/skills/redactar-articulo/SKILL.md`.
- Datos pendientes del cliente marcados `TODO(convalor)` (correo, dirección, tasa/CAT, dominio).
- Marca: solo CONVALOR; nunca mencionar marcas anteriores. Tipografías Space Grotesk + Inter.
