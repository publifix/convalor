/**
 * Visuales del blog: composiciones generativas con la paleta Convalor ampliada.
 * Sustituyen a las fotos para que un artículo nunca dependa de conseguir una imagen.
 *
 * Se renderizan en el build (sharp) a WebP/JPG, así el navegador solo carga una imagen ligera.
 * Cada artículo obtiene un estilo y una paleta a partir de su slug (determinista);
 * `estilo` y `paleta` en el frontmatter los fuerzan.
 */

export const ESTILOS = ['malla', 'aurora', 'geometrico', 'esferas', 'ondas', 'arcos'] as const;
export type Estilo = (typeof ESTILOS)[number];

/** Paletas: base Convalor (aqua, navy, negro, niebla) + tonos vecinos para dar variedad. */
export const PALETAS = {
  laguna: { bg: '#0A1F2E', colors: ['#01C7B8', '#3FD0F0', '#2F6BFF', '#7FE6DA', '#0F2A3D'], dark: true },
  menta: { bg: '#F4FBF8', colors: ['#7FE6DA', '#B9F3D0', '#01C7B8', '#9ADCF7', '#0A1F2E'], dark: false },
  noche: { bg: '#07090D', colors: ['#018F84', '#4A47E0', '#01C7B8', '#0F2A3D', '#7FE6DA'], dark: true },
  arena: { bg: '#F3EEE6', colors: ['#01C7B8', '#0A1F2E', '#E8C9A6', '#7FE6DA', '#015B54'], dark: false },
  cielo: { bg: '#EEF4FF', colors: ['#4C7DFF', '#7FE6DA', '#B7B2FF', '#01C7B8', '#0A1F2E'], dark: false },
  profundo: { bg: '#014A45', colors: ['#01C7B8', '#D5F56B', '#7FE6DA', '#0A1F2E', '#B9F3D0'], dark: true },
  lima: { bg: '#F7F9EE', colors: ['#D5F56B', '#01C7B8', '#0A1F2E', '#B9F3D0', '#018F84'], dark: false },
} as const;
export type Paleta = keyof typeof PALETAS;
export const PALETA_KEYS = ['laguna', 'menta', 'noche', 'arena', 'cielo', 'profundo', 'lima'] as const satisfies readonly Paleta[];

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
    return ((s >>> 0) % 100000) / 100000;
  };
}

export function pickVisual(slug: string, estilo?: Estilo, paleta?: Paleta) {
  const h = hash(slug);
  const e = estilo ?? ESTILOS[h % ESTILOS.length];
  let p: Paleta = paleta ?? PALETA_KEYS[hash(slug + '·p') % PALETA_KEYS.length];
  // Las mallas difuminadas lucen mejor sobre fondo oscuro: si salió una paleta clara, se cambia.
  if (!paleta && (e === 'malla' || e === 'ondas') && !PALETAS[p].dark) p = (['laguna', 'noche', 'profundo'] as const)[h % 3];
  return { estilo: e, paleta: p };
}

type Ctx = { w: number; h: number; r: () => number; p: (typeof PALETAS)[Paleta]; id: string };
const f = (n: number) => n.toFixed(1);
const pick = <T,>(r: () => number, arr: readonly T[]) => arr[Math.floor(r() * arr.length)];

/* ---------- Estilos ---------- */

/** Malla: manchas de color muy difuminadas, tipo aurora suave. */
function malla({ w, h, r, p, id }: Ctx) {
  const m = Math.max(w, h);
  const blobs = (p.dark ? p.colors : p.colors.slice(0, 4))
    .map((c, i) => {
      const k = i === 4 ? 0.45 : 1; // el quinto color (el más oscuro/claro) da profundidad, más chico
      return `<ellipse cx="${f((0.1 + r() * 0.8) * w)}" cy="${f((0.1 + r() * 0.8) * h)}" rx="${f(m * (0.22 + r() * 0.2) * k)}" ry="${f(m * (0.14 + r() * 0.14) * k)}" fill="${c}" opacity="${i === 4 ? 0.8 : 1}" transform="rotate(${f(r() * 180)} ${f(w / 2)} ${f(h / 2)})"/>`;
    })
    .join('');
  return `<defs><filter id="${id}b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${f(m * 0.065)}"/></filter></defs><g filter="url(#${id}b)">${blobs}</g>`;
}

/** Aurora: listones ondulados con degradado sobre fondo profundo. */
function aurora({ w, h, r, p, id }: Ctx) {
  const n = 4;
  let defs = `<filter id="${id}s" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="${f(h * 0.03)}"/></filter>`;
  let out = '';
  for (let i = 0; i < n; i++) {
    const c1 = p.colors[i % p.colors.length];
    const c2 = p.colors[(i + 2) % p.colors.length];
    defs += `<linearGradient id="${id}a${i}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c1}" stop-opacity="0"/><stop offset="0.35" stop-color="${c1}"/><stop offset="0.75" stop-color="${c2}"/><stop offset="1" stop-color="${c2}" stop-opacity="0.2"/></linearGradient>`;
    const y0 = h * (0.15 + 0.7 * (i / (n - 1))) + (r() - 0.5) * h * 0.2;
    const a = h * (0.18 + r() * 0.25);
    const d = `M${f(-w * 0.1)} ${f(y0)} C ${f(w * 0.3)} ${f(y0 - a)}, ${f(w * 0.6)} ${f(y0 + a)}, ${f(w * 1.1)} ${f(y0 - a * 0.4)}`;
    const sw = h * (0.1 + r() * 0.16);
    out += `<path d="${d}" fill="none" stroke="url(#${id}a${i})" stroke-width="${f(sw)}" stroke-linecap="round" opacity="0.9" filter="url(#${id}s)"/>`;
    out += `<path d="${d}" fill="none" stroke="${c1}" stroke-opacity="0.55" stroke-width="${f(Math.max(1.5, h * 0.004))}"/>`;
  }
  return `<defs>${defs}</defs>${out}`;
}

/** Geométrico: retícula tipo póster suizo/Bauhaus con círculos, medios círculos y cuartos. */
function geometrico({ w, h, r, p }: Ctx) {
  const rows = 3;
  const s = h / rows;
  const cols = Math.ceil(w / s);
  const ox = (w - cols * s) / 2;
  const cs = p.colors;
  let out = '';
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < cols; x++) {
      const X = ox + x * s,
        Y = y * s;
      const bg = r() < 0.45 ? pick(r, cs) : null;
      if (bg) out += `<rect x="${f(X)}" y="${f(Y)}" width="${f(s + 0.5)}" height="${f(s + 0.5)}" fill="${bg}"/>`;
      let c: string = pick(r, cs);
      if (c === bg) c = p.bg;
      const t = Math.floor(r() * 6);
      const rot = Math.floor(r() * 4) * 90;
      const cx = X + s / 2,
        cy = Y + s / 2;
      const g = (inner: string) => `<g transform="rotate(${rot} ${f(cx)} ${f(cy)})">${inner}</g>`;
      if (t === 0) out += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(s * 0.42)}" fill="${c}"/>`;
      else if (t === 1) out += g(`<path d="M${f(X)} ${f(Y + s)} A ${f(s)} ${f(s)} 0 0 1 ${f(X + s)} ${f(Y)} L ${f(X + s)} ${f(Y + s)} Z" fill="${c}"/>`);
      else if (t === 2) out += g(`<path d="M${f(X)} ${f(Y + s)} A ${f(s / 2)} ${f(s / 2)} 0 0 1 ${f(X + s)} ${f(Y + s)} Z" fill="${c}"/>`);
      else if (t === 3) out += g(`<path d="M${f(X)} ${f(Y)} L ${f(X + s)} ${f(Y)} L ${f(X)} ${f(Y + s)} Z" fill="${c}"/>`);
      else if (t === 4) {
        let st = '';
        for (let k = 0; k < 5; k++) st += `<rect x="${f(X)}" y="${f(Y + (k * s) / 5)}" width="${f(s)}" height="${f(s / 10)}" fill="${c}"/>`;
        out += g(st);
      } else out += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(s * 0.36)}" fill="none" stroke="${c}" stroke-width="${f(s * 0.12)}"/>`;
    }
  return `<g>${out}</g>`;
}

/** Esferas: volúmenes con luz y sombra suave, flotando sobre un degradado. */
function esferas({ w, h, r, p, id }: Ctx) {
  let defs = `<filter id="${id}sh" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${f(h * 0.05)}"/></filter><linearGradient id="${id}bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.bg}"/><stop offset="1" stop-color="${p.dark ? p.colors[4] : p.colors[3]}" stop-opacity="${p.dark ? 0.9 : 0.45}"/></linearGradient>`;
  let out = `<rect width="${w}" height="${h}" fill="url(#${id}bg)"/>`;
  const flip = r() < 0.5;
  // Composición fija (grande, mediana, pequeña) que no se encima; varía con espejo y desplazamiento.
  const spots = [
    [0.64, 0.52, 0.36],
    [0.27, 0.38, 0.2],
    [0.88, 0.2, 0.1],
  ].map(([x, y, k]) => [(flip ? 1 - x : x) * w + (r() - 0.5) * w * 0.04, y * h + (r() - 0.5) * h * 0.06, k * h * (0.95 + r() * 0.15)]);
  for (let i = 0; i < 3; i++) {
    const [cx, cy, rad] = spots[i];
    const c = p.colors[i];
    const c2 = p.colors[(i + 1) % 4];
    defs += `<radialGradient id="${id}o${i}" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.85"/><stop offset="0.18" stop-color="${c}"/><stop offset="0.75" stop-color="${c2}"/><stop offset="1" stop-color="${p.colors[4]}"/></radialGradient>`;
    out += `<ellipse cx="${f(cx + rad * 0.15)}" cy="${f(cy + rad * 0.9)}" rx="${f(rad * 0.85)}" ry="${f(rad * 0.22)}" fill="#000" opacity="${p.dark ? 0.45 : 0.18}" filter="url(#${id}sh)"/>`;
    out += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(rad)}" fill="url(#${id}o${i})"/>`;
  }
  return `<defs>${defs}</defs>${out}`;
}

/** Ondas: decenas de líneas finas que forman un relieve, sobre una malla de color. */
function ondas(ctx: Ctx) {
  const { w, h, r, p } = ctx;
  const base = malla({ ...ctx, r: rng(Math.floor(r() * 1e9)) });
  const lines = 34;
  const amp = h * (0.08 + r() * 0.08);
  const fr = 1.2 + r() * 1.6;
  const ph = r() * Math.PI * 2;
  const stroke = p.dark ? '#FFFFFF' : p.colors[4];
  let out = '';
  for (let i = 0; i < lines; i++) {
    const y0 = (h * (i + 0.5)) / lines;
    let d = '';
    for (let x = 0; x <= 40; x++) {
      const X = (w * x) / 40;
      const t = X / w;
      const env = Math.exp(-Math.pow((t - 0.55) / 0.35, 2));
      const Y = y0 + Math.sin(t * Math.PI * fr * 2 + ph + i * 0.18) * amp * env;
      d += `${x ? 'L' : 'M'}${f(X)} ${f(Y)}`;
    }
    out += `<path d="${d}" fill="none" stroke="${stroke}" stroke-opacity="${p.dark ? 0.22 : 0.28}" stroke-width="${f(Math.max(1, h * 0.0022))}"/>`;
  }
  return `${base}<g>${out}</g>`;
}

/** Arcos: arcos concéntricos desde una esquina, como un arcoíris de la paleta. */
function arcos({ w, h, r, p }: Ctx) {
  const corner = Math.floor(r() * 4);
  const cx = corner % 2 ? w : 0;
  const cy = corner > 1 ? h : 0;
  const m = Math.hypot(w, h) * (0.75 + r() * 0.2);
  const n = 7;
  let out = '';
  for (let i = 0; i < n; i++) {
    const rad = m * (1 - i / n);
    out += `<circle cx="${cx}" cy="${cy}" r="${f(rad)}" fill="${i % 2 === 0 ? p.colors[(i / 2) % 5] : p.bg}"/>`;
  }
  const ox = w - cx,
    oy = h - cy;
  const m2 = h * 0.35;
  for (let i = 0; i < 3; i++) out += `<circle cx="${ox}" cy="${oy}" r="${f(m2 * (1 - i / 3))}" fill="${i % 2 ? p.bg : p.colors[(i + 3) % 5]}"/>`;
  return `<g>${out}</g>`;
}

const RENDER: Record<Estilo, (c: Ctx) => string> = { malla, aurora, geometrico, esferas, ondas, arcos };

/** SVG (string) del visual. Pensado para renderizarse con sharp en el build. */
export function postVisualSvg(opts: { slug: string; estilo?: Estilo; paleta?: Paleta; width: number; height: number }): string {
  const { width: w, height: h, slug } = opts;
  const v = pickVisual(slug, opts.estilo, opts.paleta);
  const p = PALETAS[v.paleta];
  const r = rng(hash(slug + v.estilo + v.paleta));
  const id = 'v' + hash(slug).toString(36);
  const body = RENDER[v.estilo]({ w, h, r, p, id });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${p.bg}"/>${body}</svg>`;
}

export function isDarkPalette(paleta: Paleta) {
  return PALETAS[paleta].dark;
}
