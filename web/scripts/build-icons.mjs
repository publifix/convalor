/**
 * Kit de íconos de CONVALOR (favicons, webclips, PWA, Windows).
 * Uso: node scripts/build-icons.mjs  → escribe en public/ y en ../entregables/favicon-kit/
 *
 * Diseño: placa negra Convalor (#0A0A0A) con esquinas redondeadas y el check de la V en aqua,
 * grande y centrado ópticamente. En tamaños pequeños la V crece para no perder legibilidad.
 */
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const INK = '#0A0A0A';
const AQUA = '#01C7B8';
const NAVY = '#0A1F2E';
// Isotipo del Logo Kit v1, normalizado a su caja (216.3 × 263.76).
const V = 'M216.3 0L173.39 0L75.85 218.25L40.17 128L0 128L53.68 263.76L98.42 263.76Z';
const VW = 216.3, VH = 263.76;

/** SVG cuadrado de `size`. fill: proporción de la altura que ocupa la V. radius: 0..0.5 (0 = sin redondeo). */
function iconSvg({ size = 512, fill = 0.58, radius = 0.22, bg = INK, fg = AQUA } = {}) {
  const s = (size * fill) / VH;
  const w = VW * s, h = VH * s;
  // Centro óptico: la V tiene más masa abajo a la izquierda; se compensa 3% a la derecha y 1% arriba.
  const x = (size - w) / 2 + size * 0.012;
  const y = (size - h) / 2 - size * 0.008;
  const r = size * radius;
  const plate = bg ? `<rect width="${size}" height="${size}" rx="${r}" fill="${bg}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${plate}<path d="${V}" fill="${fg}" transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${s.toFixed(4)})"/></svg>`;
}

const png = (svg, size) => sharp(Buffer.from(svg), { density: 72 * 4 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

/** ICO con varias resoluciones PNG embebidas. */
function ico(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  const dir = Buffer.alloc(16 * pngs.length);
  let offset = 6 + dir.length;
  pngs.forEach(({ size, buf }, i) => {
    const o = i * 16;
    dir.writeUInt8(size >= 256 ? 0 : size, o); dir.writeUInt8(size >= 256 ? 0 : size, o + 1);
    dir.writeUInt8(0, o + 2); dir.writeUInt8(0, o + 3);
    dir.writeUInt16LE(1, o + 4); dir.writeUInt16LE(32, o + 6);
    dir.writeUInt32LE(buf.length, o + 8); dir.writeUInt32LE(offset, o + 12);
    offset += buf.length;
  });
  return Buffer.concat([header, dir, ...pngs.map((p) => p.buf)]);
}

const root = path.dirname(new URL(import.meta.url).pathname);
const pub = path.join(root, '..', 'public');
const kit = path.join(root, '..', '..', 'entregables', 'favicon-kit');
fs.mkdirSync(kit, { recursive: true });

const files = {};
// Favicons de pestaña: placa redondeada; en 16 px la V ocupa más.
files['favicon.svg'] = Buffer.from(iconSvg({ size: 64, fill: 0.62, radius: 0.22 }));
for (const [size, fill, radius] of [[16, 0.72, 0.18], [32, 0.66, 0.2], [48, 0.62, 0.22]])
  files[`favicon-${size}.png`] = await png(iconSvg({ size: 256, fill, radius }), size);
files['favicon.ico'] = ico([16, 32, 48].map((size) => ({ size, buf: files[`favicon-${size}.png`] })));
// Apple: cuadrado completo (iOS aplica su propia máscara redondeada).
files['apple-touch-icon.png'] = await png(iconSvg({ size: 720, fill: 0.5, radius: 0 }), 180);
// PWA / Android: "any" con placa redondeada y "maskable" a sangre con zona segura del 80%.
for (const size of [192, 512]) {
  files[`icon-${size}.png`] = await png(iconSvg({ size: 1024, fill: 0.56, radius: 0.22 }), size);
  files[`icon-maskable-${size}.png`] = await png(iconSvg({ size: 1024, fill: 0.44, radius: 0 }), size);
}
// Windows: mosaico 150 sobre fondo negro del manifiesto.
files['mstile-150.png'] = await png(iconSvg({ size: 600, fill: 0.42, radius: 0 }), 150);
// Safari (pestaña fijada): monocromo, sin placa.
files['safari-pinned-tab.svg'] = Buffer.from(iconSvg({ size: 64, fill: 0.86, radius: 0, bg: null, fg: '#000' }));

const base = process.env.BASE_PATH || '/convalor/';
files['site.webmanifest'] = Buffer.from(
  JSON.stringify(
    {
      name: 'Convalor — Préstamos con garantía inmobiliaria',
      short_name: 'Convalor',
      lang: 'es-MX',
      start_url: base,
      scope: base,
      display: 'standalone',
      background_color: INK,
      theme_color: INK,
      icons: [
        { src: `${base}icon-192.png`, sizes: '192x192', type: 'image/png', purpose: 'any' },
        { src: `${base}icon-512.png`, sizes: '512x512', type: 'image/png', purpose: 'any' },
        { src: `${base}icon-maskable-192.png`, sizes: '192x192', type: 'image/png', purpose: 'maskable' },
        { src: `${base}icon-maskable-512.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    null,
    2,
  ),
);
files['browserconfig.xml'] = Buffer.from(
  `<?xml version="1.0" encoding="utf-8"?>\n<browserconfig><msapplication><tile><square150x150logo src="${base}mstile-150.png"/><TileColor>${INK}</TileColor></tile></msapplication></browserconfig>\n`,
);
// Fuente maestra en alta para diseño.
files['convalor-icono-1024.png'] = await png(iconSvg({ size: 1024, fill: 0.56, radius: 0.22 }), 1024);
files['convalor-icono.svg'] = Buffer.from(iconSvg({ size: 1024, fill: 0.56, radius: 0.22 }));

for (const [name, buf] of Object.entries(files)) {
  fs.writeFileSync(path.join(kit, name), buf);
  // manifest y browserconfig del sitio se generan en src/pages (usan SITE_URL/BASE_PATH).
  if (!name.startsWith('convalor-icono') && !['site.webmanifest', 'browserconfig.xml'].includes(name)) fs.writeFileSync(path.join(pub, name), buf);
}
console.log('Kit listo:', Object.keys(files).length, 'archivos');
export { NAVY };
