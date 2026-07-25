#!/usr/bin/env bun
/**
 * Tarik edisi Ben's Bites dari RSS, bersihkan, simpan sebagai markdown mentah.
 *
 *   bun run kabar:tarik            # ambil yang belum ada
 *   bun run kabar:tarik --semua    # tulis ulang termasuk yang sudah ada
 *
 * Skrip ini SENGAJA tidak menerjemahkan apa pun. Tugasnya cuma satu: bikin
 * bahan mentah yang bersih dan bisa diulang. Penerjemahan dikerjakan terpisah
 * lewat Claude Code dengan skill `anti-slop-writing-id`, karena kualitas
 * terjemahan itu penilaian bahasa, bukan sesuatu yang pantas dipasrahkan ke
 * pipa otomatis tanpa mata manusia.
 *
 * Idempoten: file yang sudah ada dilewati, jadi aman dijalankan berkala.
 */

import { mkdir, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import TurndownService from 'turndown';

const FEED = 'https://www.bensbites.com/feed';
const AKAR = new URL('../kabar-ai', import.meta.url).pathname;
const MENTAH = join(AKAR, '_mentah');

// ─── Ambil feed ──────────────────────────────────────────────────────────────

async function ambilFeed() {
  const res = await fetch(FEED, {
    headers: { 'User-Agent': 'kabar-ai/1.0 (+arsip pribadi)' },
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok) throw new Error(`Feed balas HTTP ${res.status}`);
  return res.text();
}

// ─── Parse RSS ───────────────────────────────────────────────────────────────

/**
 * Ambil isi satu tag. RSS Substack membungkus hampir semuanya dalam CDATA,
 * tapi tidak konsisten — sebagian field polos. Dua-duanya ditangani.
 */
function isiTag(blok, tag) {
  const cocok = blok.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, 'i'));
  if (!cocok) return '';
  const mentah = cocok[1].trim();
  const cdata = mentah.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);
  return (cdata ? cdata[1] : mentah).trim();
}

function nyahEntitas(s) {
  const peta = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
  return s
    .replace(/&#(\d+);/g, (_, d) => String.fromCharCode(Number(d)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/&([a-z]+);/gi, (utuh, n) => peta[n.toLowerCase()] ?? utuh);
}

function parseItem(xml) {
  const blok = xml.split(/<item[\s>]/i).slice(1);
  return blok.map((b) => {
    const potong = b.slice(0, b.search(/<\/item>/i));
    return {
      judul: nyahEntitas(isiTag(potong, 'title')),
      tautan: isiTag(potong, 'link'),
      terbit: isiTag(potong, 'pubDate'),
      ringkas: nyahEntitas(isiTag(potong, 'description')),
      html: isiTag(potong, 'content:encoded') || isiTag(potong, 'description'),
    };
  });
}

// ─── HTML → Markdown ─────────────────────────────────────────────────────────

const td = new TurndownService({
  headingStyle: 'atx',
  bulletListMarker: '-',
  codeBlockStyle: 'fenced',
  emDelimiter: '*',
});

// Widget langganan Substack ikut terbawa di content:encoded dan jadi sampah
// ("Subscribe now", tombol, form email, ikon SVG). Dibuang di level DOM, bukan
// dicari-ganti di teks hasil — regex pada markdown jadi jauh lebih rapuh.
td.remove(['form', 'input', 'button', 'svg', 'style', 'script']);

// Substack membungkus tiap gambar dalam <picture><source srcset> + <img>.
// Turndown default bisa memuntahkan srcset raksasa. Ambil src-nya saja.
td.addRule('gambarSubstack', {
  filter: 'figure',
  replacement: (_isi, node) => {
    const img = node.querySelector?.('img');
    const src = img?.getAttribute('src') || '';
    const alt = img?.getAttribute('alt') || '';
    const cap = node.querySelector?.('figcaption')?.textContent?.trim() || '';
    if (!src) return cap ? `\n\n*${cap}*\n\n` : '';
    return `\n\n![${alt}](${src})${cap ? `\n\n*${cap}*` : ''}\n\n`;
  },
});

function keMarkdown(html) {
  return td
    .turndown(html)
    .replace(/\n{3,}/g, '\n\n')
    .replace(/[ \t]+$/gm, '')
    .trim();
}

// ─── Penamaan ────────────────────────────────────────────────────────────────

function keSlug(judul) {
  return judul
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

function tanggalISO(pubDate) {
  const d = new Date(pubDate);
  return Number.isNaN(d.getTime()) ? 'tanpa-tanggal' : d.toISOString().slice(0, 10);
}

// YAML butuh kutip ganda di-escape, dan judul Ben's Bites sering pakai apostrof.
const kutip = (s) => `"${String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;

function bikinBerkas(item) {
  const tgl = tanggalISO(item.terbit);
  const isi = keMarkdown(item.html);
  const jumlahKata = isi.split(/\s+/).filter(Boolean).length;

  const depan = [
    '---',
    `judul_asli: ${kutip(item.judul)}`,
    `sumber: "Ben's Bites"`,
    `tautan: ${kutip(item.tautan)}`,
    `terbit: ${tgl}`,
    `jumlah_kata: ${jumlahKata}`,
    'status: belum-diterjemahkan',
    '---',
    '',
  ].join('\n');

  return { nama: `${tgl}-${keSlug(item.judul)}.md`, teks: depan + isi + '\n' };
}

// ─── Jalan ───────────────────────────────────────────────────────────────────

const tulisUlang = process.argv.includes('--semua');

await mkdir(MENTAH, { recursive: true });
const sudahAda = new Set(await readdir(MENTAH).catch(() => []));

const item = parseItem(await ambilFeed());
if (item.length === 0) {
  console.error('Feed terbaca tapi nol item. Struktur RSS-nya mungkin berubah.');
  process.exit(1);
}

let baru = 0;
let lewat = 0;
for (const it of item) {
  if (!it.judul || !it.html) continue;
  const { nama, teks } = bikinBerkas(it);
  if (sudahAda.has(nama) && !tulisUlang) {
    lewat += 1;
    continue;
  }
  await writeFile(join(MENTAH, nama), teks, 'utf8');
  console.log(`  + ${nama}`);
  baru += 1;
}

console.log(`\n${item.length} item di feed. ${baru} ditulis, ${lewat} dilewati (sudah ada).`);
if (baru > 0) {
  console.log(`\nBahan mentah ada di kabar-ai/_mentah/.`);
  console.log(`Terjemahkan dengan Claude Code: /kabar-terjemah`);
}
