import sharp from 'sharp';
import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const ROOT = '/Users/ibrahimnh/Documents/catatan-ibrahim/macbook/ai-builder-web';
const PUB = resolve(ROOT, 'public');
const W = 1200, H = 630;

// Cache fonts outside public/ so they don't get deployed as static assets.
const FONTS_DIR = resolve(ROOT, '.claude/fonts-cache');
if (!existsSync(FONTS_DIR)) mkdirSync(FONTS_DIR, { recursive: true });

async function ensureFont(url, file) {
  const path = resolve(FONTS_DIR, file);
  if (existsSync(path)) return readFileSync(path);
  console.log('Downloading', file);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`fetch ${file}: ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(path, buf);
  return buf;
}

// Plus Jakarta Sans TTF (from gstatic, resolved via CSS2 API with non-WOFF2 UA)
const jakartaMedium = await ensureFont(
  'https://fonts.gstatic.com/s/plusjakartasans/v12/LDIbaomQNQcsA88c7O9yZ4KMCoOg4IA6-91aHEjcWuA_m07NSg.ttf',
  'PlusJakartaSans-Medium.ttf',
);
const jakartaSemiBold = await ensureFont(
  'https://fonts.gstatic.com/s/plusjakartasans/v12/LDIbaomQNQcsA88c7O9yZ4KMCoOg4IA6-91aHEjcWuA_d0nNSg.ttf',
  'PlusJakartaSans-SemiBold.ttf',
);
const jakartaBold = await ensureFont(
  'https://fonts.gstatic.com/s/plusjakartasans/v12/LDIbaomQNQcsA88c7O9yZ4KMCoOg4IA6-91aHEjcWuA_TknNSg.ttf',
  'PlusJakartaSans-Bold.ttf',
);

const fontFaceCss = `
  @font-face { font-family: 'Jakarta'; font-weight: 500; src: url('data:font/ttf;base64,${jakartaMedium.toString('base64')}'); }
  @font-face { font-family: 'Jakarta'; font-weight: 600; src: url('data:font/ttf;base64,${jakartaSemiBold.toString('base64')}'); }
  @font-face { font-family: 'Jakarta'; font-weight: 700; src: url('data:font/ttf;base64,${jakartaBold.toString('base64')}'); }
`;

// Color tokens (matches brand: neutral-950 bg, neutral-50/400/500 text, neutral-800 borders)
const C = {
  bg: '#0a0a0a',
  bgGrad: '#171717',
  fg: '#fafafa',
  muted: '#a3a3a3',
  dim: '#525252',
  border: '#262626',
  accent: '#fafafa',
};

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <style>${fontFaceCss}</style>
    <radialGradient id="bgGlow" cx="20%" cy="0%" r="80%">
      <stop offset="0%" stop-color="${C.bgGrad}" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="${C.bg}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="bgGlow2" cx="100%" cy="100%" r="60%">
      <stop offset="0%" stop-color="${C.bgGrad}" stop-opacity="0.6"/>
      <stop offset="100%" stop-color="${C.bg}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" x="0" y="0" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="${C.border}" stroke-width="0.6" stroke-opacity="0.5"/>
    </pattern>
  </defs>

  <!-- Base + atmospheric layers -->
  <rect width="${W}" height="${H}" fill="${C.bg}"/>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>
  <rect width="${W}" height="${H}" fill="url(#bgGlow)"/>
  <rect width="${W}" height="${H}" fill="url(#bgGlow2)"/>

  <!-- Subtle inner border (1px, neutral-800) -->
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" fill="none" stroke="${C.border}" stroke-width="1"/>

  <!-- Top brand row: AI mark + AI Builder wordmark -->
  <g transform="translate(72, 72)">
    <rect width="44" height="44" rx="10" fill="${C.fg}"/>
    <text x="22" y="30" text-anchor="middle"
          font-family="Jakarta, system-ui, sans-serif" font-size="22" font-weight="700"
          letter-spacing="-0.8" fill="${C.bg}">AI</text>
    <text x="60" y="30"
          font-family="Jakarta, system-ui, sans-serif" font-size="22" font-weight="600"
          letter-spacing="-0.5" fill="${C.fg}">AI Builder</text>
  </g>

  <!-- Top-right meta tag -->
  <g transform="translate(${W - 72}, 92)">
    <text text-anchor="end"
          font-family="Jakarta, system-ui, sans-serif" font-size="16" font-weight="500"
          letter-spacing="0.8" fill="${C.muted}" text-rendering="geometricPrecision">ROADMAP 30 HARI</text>
  </g>

  <!-- Headline (large, two-line — second line muted, mirrors site style) -->
  <g transform="translate(72, 280)">
    <text font-family="Jakarta, system-ui, sans-serif" font-size="92" font-weight="700"
          letter-spacing="-3.5" fill="${C.fg}">Tim kamu pegang AI.</text>
    <text y="108" font-family="Jakarta, system-ui, sans-serif" font-size="92" font-weight="700"
          letter-spacing="-3.5" fill="${C.dim}">Bukan sebaliknya.</text>
  </g>

  <!-- Footer separator + bottom row -->
  <line x1="72" y1="${H - 110}" x2="${W - 72}" y2="${H - 110}" stroke="${C.border}" stroke-width="1"/>

  <g transform="translate(72, ${H - 60})">
    <circle cx="6" cy="-5" r="4" fill="${C.fg}"/>
    <text x="22" y="0"
          font-family="Jakarta, system-ui, sans-serif" font-size="22" font-weight="500"
          letter-spacing="-0.3" fill="${C.muted}">Untuk non-teknis · Build &amp; ship bareng AI</text>
  </g>

  <g transform="translate(${W - 72}, ${H - 60})">
    <text text-anchor="end"
          font-family="Jakarta, system-ui, sans-serif" font-size="22" font-weight="600"
          letter-spacing="-0.3" fill="${C.fg}">sharing.sarbeh.com →</text>
  </g>
</svg>`;

// Keep the source SVG outside public/ — it's 250KB+ due to embedded fonts and
// only the rasterized og.png is referenced by meta tags.
writeFileSync(resolve(ROOT, '.claude/og.svg'), svg);

const pngBuf = await sharp(Buffer.from(svg), { density: 144 })
  .resize(W, H)
  .png({ compressionLevel: 9 })
  .toBuffer();
writeFileSync(resolve(PUB, 'og.png'), pngBuf);

// Also a slightly higher-quality JPG for platforms that prefer it (smaller file)
const jpgBuf = await sharp(Buffer.from(svg), { density: 144 })
  .resize(W, H)
  .jpeg({ quality: 92, progressive: true })
  .toBuffer();
writeFileSync(resolve(PUB, 'og.jpg'), jpgBuf);

console.log('OK og:', { svg: svg.length, png: pngBuf.length, jpg: jpgBuf.length });
