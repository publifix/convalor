import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Blog "Aprende" de Convalor.
 * Cada artículo es un .md en src/content/blog/ (ver .claude/skills/redactar-articulo/SKILL.md).
 */
export const PILLARS = ['aprende', 'asi-funciona', 'voces-reales', 'detras-de-convalor'] as const;

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(80),
      /** Meta description: 140–160 caracteres, con la palabra clave. */
      description: z.string().min(80).max(170),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      pillar: z.enum(PILLARS),
      /** Palabra clave principal (SEO). */
      keyword: z.string(),
      tags: z.array(z.string()).default([]),
      audience: z.enum(['negocio', 'liquidez', 'cripto', 'general']).default('general'),
      /** Visual de portada: plasta de degradado automática. `tone` fuerza la familia de color. */
      tone: z.enum(['aqua', 'navy', 'mist', 'ink']).optional(),
      /** Opcional: foto de portada (solo si se tiene; nunca bloquea la publicación). */
      cover: image().optional(),
      coverAlt: z.string().optional(),
      author: z.string().default('Equipo Convalor'),
      /** Preguntas frecuentes del artículo → acordeón + datos estructurados FAQPage. */
      faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
      /** Reel relacionado (ruta en /public/reels/ sin extensión). */
      reel: z.string().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog };
