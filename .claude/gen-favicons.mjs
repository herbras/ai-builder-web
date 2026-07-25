import sharp from 'sharp';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const PUB = '/Users/ibrahimnh/Documents/catatan-ibrahim/macbook/ai-builder-web/public';

// Source SVG for raster output (no media query — one consistent dark-bg version)
// Higher viewBox/fontsize tuned for raster crispness; mathematically same layout as favicon.svg.
const RASTER_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="7" fill="#0a0a0a"/>
  <text x="16" y="21.5" text-anchor="middle"
        font-family="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', 'Plus Jakarta Sans', sans-serif"
        font-size="15.5" font-weight="700" letter-spacing="-0.6" fill="#fafafa">AI</text>
  <circle cx="25.5" cy="6.5" r="1.6" fill="#fafafa"/>
</svg>`;

// For apple-touch-icon (180×180), redesign at larger viewBox so type doesn't lose weight
const APPLE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180">
  <rect width="180" height="180" rx="38" fill="#0a0a0a"/>
  <text x="90" y="118" text-anchor="middle"
        font-family="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', 'Plus Jakarta Sans', sans-serif"
        font-size="86" font-weight="700" letter-spacing="-3" fill="#fafafa">AI</text>
  <circle cx="142" cy="38" r="9" fill="#fafafa"/>
</svg>`;

async function pngFromSvg(svg, size) {
  return sharp(Buffer.from(svg))
    .resize(size, size, { fit: 'contain' })
    .png({ compressionLevel: 9 })
    .toBuffer();
}

// Build a multi-image ICO embedding 16, 32, 48 PNGs
function buildIco(pngs) {
  const ICONDIR_SIZE = 6;
  const ENTRY_SIZE = 16;
  const headerSize = ICONDIR_SIZE + ENTRY_SIZE * pngs.length;
  const dir = Buffer.alloc(ICONDIR_SIZE);
  dir.writeUInt16LE(0, 0);     // reserved
  dir.writeUInt16LE(1, 2);     // type=icon
  dir.writeUInt16LE(pngs.length, 4);

  const entries = [];
  let offset = headerSize;
  for (const { size, data } of pngs) {
    const e = Buffer.alloc(ENTRY_SIZE);
    e.writeUInt8(size === 256 ? 0 : size, 0);
    e.writeUInt8(size === 256 ? 0 : size, 1);
    e.writeUInt8(0, 2); // colors
    e.writeUInt8(0, 3); // reserved
    e.writeUInt16LE(1, 4); // planes
    e.writeUInt16LE(32, 6); // bpp
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    entries.push(e);
    offset += data.length;
  }
  return Buffer.concat([dir, ...entries, ...pngs.map(p => p.data)]);
}

const png16 = await pngFromSvg(RASTER_SVG, 16);
const png32 = await pngFromSvg(RASTER_SVG, 32);
const png48 = await pngFromSvg(RASTER_SVG, 48);
const png180 = await pngFromSvg(APPLE_SVG, 180);

writeFileSync(resolve(PUB, 'favicon-16.png'), png16);
writeFileSync(resolve(PUB, 'favicon-32.png'), png32);
writeFileSync(resolve(PUB, 'apple-touch-icon.png'), png180);

const ico = buildIco([
  { size: 16, data: png16 },
  { size: 32, data: png32 },
  { size: 48, data: png48 },
]);
writeFileSync(resolve(PUB, 'favicon.ico'), ico);

console.log('OK favicons:', {
  '16': png16.length,
  '32': png32.length,
  '48': png48.length,
  '180': png180.length,
  'ico': ico.length,
});
