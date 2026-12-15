/**
 * Visuales del blog: "plastas" de degradado con la paleta Convalor.
 * Sustituyen a las fotos de portada para que un artículo nunca dependa de conseguir una imagen.
 *
 * Una sola función genera el SVG que se usa en la página (portada y tarjetas) y en la
 * imagen para compartir (Open Graph), así ambos coinciden siempre.
 * El diseño se elige solo a partir del slug (determinista) y de la familia de color del pilar.
 */

export type VisualTone = 'aqua' | 'navy' | 'mist' | 'ink';

const C = {
  ink: '#0A0A0A',
  navy: '#0A1F2E',
  navy800: '#0F2A3D',
  aqua100: '#E0FAF7',
  aqua300: '#7FE6DA',
  aqua500: '#01C7B8',
  aqua700: '#018F84',
  aqua900: '#015B54',
  mist50: '#FBFBF8',
  mist100: '#F2F3F3',
  white: '#FFFFFF',
};

/** Familias: fondo + 3 manchas de color + color del motivo V. */
const FAMILIES: Record<VisualTone, { bg: string; blobs: [string, string, string]; v: string; vOpacity: number; dark: boolean }> = {
  aqua: { bg: C.aqua100, blobs: [C.aqua500, C.aqua300, C.white], v: C.navy, vOpacity: 0.09, dark: false },
  mist: { bg: C.mist50, blobs: [C.aqua300, C.aqua500, C.aqua100], v: C.aqua700, vOpacity: 0.14, dark: false },
  navy: { bg: C.navy, blobs: [C.aqua700, C.aqua500, C.navy800], v: C.aqua300, vOpacity: 0.16, dark: true },
  ink: { bg: C.ink, blobs: [C.aqua900, C.navy800, C.aqua500], v: C.aqua500, vOpacity: 0.2, dark: true },
};

/** Familia por pilar (se puede forzar con `tone` en el frontmatter). */
export const PILLAR_TONES: Record<string, VisualTone[]> = {
  aprende: ['aqua', 'mist', 'navy'],
  'asi-funciona': ['navy', 'aqua'],
  'voces-reales': ['mist', 'aqua'],
  'detras-de-convalor': ['ink', 'navy'],
};

function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rng(seed: number) {
  let s = seed || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) % 10000) / 10000;
  };
}

export function pickTone(slug: string, pillar: string, tone?: VisualTone): VisualTone {
  if (tone) return tone;
  const list = PILLAR_TONES[pillar] ?? ['aqua'];
  return list[hash(slug) % list.length];
}

export function isDarkTone(tone: VisualTone): boolean {
  return FAMILIES[tone].dark;
}

/** Isotipo (check de la V) normalizado a una caja de 220 × 268. */
const V_PATH = 'M218.3 2L175.39 2L77.85 220.25L42.17 130L2 130L55.68 265.76L100.42 265.76Z';

interface VisualOptions {
  slug: string;
  pillar: string;
  tone?: VisualTone;
  width?: number;
  height?: number;
  /** Prefijo para ids internos del SVG (evita choques cuando hay varios en la página). */
  idPrefix?: string;
  /** Incluir grano (textura fina). */
  grain?: boolean;
}

/** SVG completo (string) de la plasta de degradado. */
export function postVisualSvg({ slug, pillar, tone, width = 1600, height = 900, idPrefix, grain = true }: VisualOptions): string {
  const t = pickTone(slug, pillar, tone);
  const f = FAMILIES[t];
  const r = rng(hash(slug + t));
  const id = idPrefix ?? `v${hash(slug).toString(36)}`;
  const big = Math.max(width, height);

  const blobs = f.blobs
    .map((color, i) => {
      const cx = (0.1 + r() * 0.8) * width;
      const cy = (i === 0 ? 0.55 + r() * 0.4 : r()) * height;
      const rad = (0.45 + r() * 0.35) * big;
      return `<radialGradient id="${id}g${i}" cx="${cx.toFixed(0)}" cy="${cy.toFixed(0)}" r="${rad.toFixed(0)}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${color}" stop-opacity="${i === 2 ? 0.7 : 0.95}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`;
    })
    .join('');

  // Motivo: el check de la V, grande y recortado, en una de cuatro posiciones.
  const layout = hash(slug) % 4;
  const vh = height * (layout % 2 === 0 ? 1.35 : 1.05);
  const scale = vh / 268;
  const vw = 220 * scale;
  const vx = [width - vw * 0.78, width - vw * 0.95, width * 0.52, -vw * 0.18][layout];
  const vy = [-vh * 0.12, height - vh * 0.82, height - vh * 0.7, -vh * 0.2][layout];

  const grainDef = grain
    ? `<filter id="${id}n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>`
    : '';
  const grainRect = grain
    ? `<rect width="${width}" height="${height}" filter="url(#${id}n)" opacity="${f.dark ? 0.09 : 0.07}" style="mix-blend-mode:overlay"/>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid slice"><defs>${blobs}${grainDef}</defs><rect width="${width}" height="${height}" fill="${f.bg}"/>${f.blobs
    .map((_, i) => `<rect width="${width}" height="${height}" fill="url(#${id}g${i})"/>`)
    .join('')}<path d="${V_PATH}" transform="translate(${vx.toFixed(1)} ${vy.toFixed(1)}) scale(${scale.toFixed(3)})" fill="none" stroke="${f.v}" stroke-opacity="${f.vOpacity * 2.2}" stroke-width="${(1.4 / scale).toFixed(2)}"/><path d="${V_PATH}" transform="translate(${vx.toFixed(1)} ${vy.toFixed(1)}) scale(${scale.toFixed(3)})" fill="${f.v}" fill-opacity="${f.vOpacity}"/>${grainRect}</svg>`;
}
