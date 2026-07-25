#!/usr/bin/env bun
/**
 * Periksa hasil terjemahan terhadap bagian checklist `anti-slop-writing-id`
 * yang bisa diukur mesin.
 *
 *   bun run kabar:periksa                 # semua file di kabar-ai/
 *   bun run kabar:periksa <berkas.md>     # satu berkas
 *
 * Yang diperiksa cuma yang objektif: hitungan dash, kosakata terlarang,
 * kepadatan titik dua, deretan kalimat sepanjang itu-itu saja, dan pembuka
 * kalimat yang berulang. Selera, akurasi terjemahan, dan apakah tulisannya
 * enak dibaca tetap butuh mata manusia. Alat ini cuma nangkep yang kasat mesin,
 * supaya yang manusiawi tidak habis buat ngitung tanda baca.
 */

import { readdir, readFile } from 'node:fs/promises';
import { basename, join } from 'node:path';

const AKAR = new URL('../kabar-ai', import.meta.url).pathname;

// Diambil dari bagian "Daftar Larangan Keras" di SKILL.md. Sengaja tidak semua,
// hanya yang benar-benar tidak punya pemakaian sah dalam bahasa sehari-hari,
// biar nol positif palsu. Kalau ada yang lolos, tambahkan di sini.
const KOSAKATA_TERLARANG = [
  'sangat penting', 'sangat krusial', 'sangat signifikan', 'tak kalah penting',
  'menyoroti', 'menggarisbawahi', 'memfasilitasi', 'mengoptimalkan', 'mengedepankan',
  'menyelami', 'mengimplementasikan', 'berkontribusi pada', 'berperan dalam',
  'selain itu,', 'di sisi lain', 'lebih lanjut', 'dengan demikian', 'oleh karena itu',
  'menariknya', 'dalam hal ini', 'di era modern', 'seiring perkembangan zaman',
  'perlu diketahui bahwa', 'penting untuk diingat', 'sebagai kesimpulan',
  'dapat disimpulkan', 'pada akhirnya,', 'tidak dapat dipungkiri', 'perlu dicatat',
  'merupakan salah satu', 'memiliki peran penting', 'berfungsi sebagai',
  'memberikan dampak positif', 'dalam rangka', 'guna meningkatkan',
  'memiliki potensi besar', 'tidak bisa dipandang sebelah mata',
  'komprehensif', 'holistik', 'inovatif', 'inklusif', 'kolaboratif',
  'transformasi digital', 'ekosistem', 'paradigma', 'optimalisasi', 'sinergi',
  'lanskap', 'tantangan dan peluang', 'kelebihan dan kekurangan',
  'meskipun demikian', 'namun perlu diingat', 'dapat dilihat bahwa',
  'pada dasarnya', 'pada intinya', 'secara fundamental', 'secara signifikan',
  'tidak hanya', 'bukan hanya', 'satu hal yang pasti', 'intinya adalah',
  'memainkan peran', 'di mana ', 'semoga membantu',
];

const PEMBUKA_PANTAU = ['hal ini', 'ini ', 'dalam ', 'selain itu', 'dengan '];

// ─── Bantu ───────────────────────────────────────────────────────────────────

function buangFrontmatter(teks) {
  return teks.startsWith('---') ? teks.replace(/^---[\s\S]*?\n---\n/, '') : teks;
}

/** Buang markup yang bukan prosa: blok kode, tautan jadi teksnya, gambar, heading. */
function keProsa(md) {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^>\s?/gm, '')
    .replace(/[*_`]/g, '');
}

/** Baris daftar dipisah: kepadatan titik dua & panjang kalimat tak berlaku di sana. */
function pisahDaftar(prosa) {
  const baris = prosa.split('\n');
  const daftar = baris.filter((b) => /^\s*[-*]\s|^\s*\d+\.\s/.test(b));
  const paragraf = baris.filter((b) => !/^\s*[-*]\s|^\s*\d+\.\s/.test(b));
  return { daftar: daftar.join('\n'), paragraf: paragraf.join('\n') };
}

function pecahKalimat(teks) {
  return teks
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.split(/\s+/).filter(Boolean).length >= 3);
}

const jumlahKata = (s) => s.split(/\s+/).filter(Boolean).length;

// ─── Pemeriksaan ─────────────────────────────────────────────────────────────

export function periksa(nama, mentah) {
  const md = buangFrontmatter(mentah);
  const prosa = keProsa(md);
  const { paragraf } = pisahDaftar(prosa);
  const kalimat = pecahKalimat(paragraf);
  const total = jumlahKata(prosa);
  const temuan = [];

  // 1. Dash. Aturan paling keras di skill: target NOL.
  const dash = (md.match(/[—–]/g) || []).length;
  if (dash > 0) temuan.push({ berat: true, pesan: `${dash} dash (— atau –). Target nol.` });

  // 2. Kosakata terlarang.
  const rendah = prosa.toLowerCase();
  const kena = KOSAKATA_TERLARANG.filter((k) => rendah.includes(k));
  if (kena.length) temuan.push({ berat: true, pesan: `kosakata terlarang: ${kena.join(', ')}` });

  // 3. Kepadatan titik dua (Claude 4,1x rate manusia). ~1 per 300 kata di prosa.
  const titikDua = (paragraf.match(/:/g) || []).length;
  const batasTitikDua = Math.max(1, Math.round(jumlahKata(paragraf) / 300));
  if (titikDua > batasTitikDua)
    temuan.push({ berat: false, pesan: `${titikDua} titik dua di prosa, wajar sekitar ${batasTitikDua}.` });

  // 4. Deretan 3+ kalimat di rentang 17-23 kata (tes cadence).
  let deret = 0;
  let deretTerpanjang = 0;
  for (const k of kalimat) {
    const n = jumlahKata(k);
    deret = n >= 17 && n <= 23 ? deret + 1 : 0;
    deretTerpanjang = Math.max(deretTerpanjang, deret);
  }
  if (deretTerpanjang >= 3)
    temuan.push({ berat: true, pesan: `${deretTerpanjang} kalimat berturut-turut di rentang 17-23 kata.` });

  // 5. Pembuka kalimat berulang.
  const pembuka = kalimat.filter((k) => PEMBUKA_PANTAU.some((p) => k.toLowerCase().startsWith(p)));
  if (kalimat.length >= 6 && pembuka.length > kalimat.length / 2)
    temuan.push({ berat: true, pesan: `${pembuka.length}/${kalimat.length} kalimat mulai dengan pembuka yang dipantau.` });

  // 6. Variasi panjang. Simpangan baku rendah = irama metronom.
  const panjang = kalimat.map(jumlahKata);
  const rerata = panjang.reduce((a, b) => a + b, 0) / (panjang.length || 1);
  const simpangan = Math.sqrt(
    panjang.reduce((a, b) => a + (b - rerata) ** 2, 0) / (panjang.length || 1)
  );
  if (panjang.length >= 8 && simpangan < 5)
    temuan.push({ berat: false, pesan: `variasi panjang kalimat rendah (simpangan ${simpangan.toFixed(1)}, sehat > 5).` });

  // 7. Partikel wacana. Nol partikel di teks santai = tell nomor satu setelah dash.
  // Daftarnya ikut bagian "Gunakan Partikel Wacana" di SKILL.md. `\b` menjaga
  // "kan" tidak ikut kena dari "bukan"/"akan", dan "ya" dari "saya"/"iya".
  const partikel = (prosa.match(/\b(sih|dong|deh|lho|loh|nih|tuh|kan|kok|ya|nah|lah|mah)\b/gi) || []).length;
  if (total > 400 && partikel === 0)
    temuan.push({ berat: false, pesan: 'nol partikel wacana (sih/kan/nih/deh) di teks sepanjang ini.' });

  return { nama, total, kalimat: kalimat.length, rerata, simpangan, partikel, temuan };
}

// ─── Jalan ───────────────────────────────────────────────────────────────────

// Bagian di bawah ini CLI-nya. Dibungkus supaya `periksa()` bisa diimpor
// skrip lain (terjemah-kabar.mjs memakainya buat memeriksa hasil sendiri)
// tanpa ikut menjalankan pemindaian folder dan process.exit.
if (import.meta.main) {
const argBerkas = process.argv[2];
const berkas = argBerkas
  ? [argBerkas]
  : (await readdir(AKAR)).filter((f) => f.endsWith('.md') && f !== 'README.md').map((f) => join(AKAR, f));

if (berkas.length === 0) {
  console.log('Belum ada terjemahan di kabar-ai/.');
  process.exit(0);
}

let adaBerat = false;
for (const b of berkas) {
  const h = periksa(basename(b), await readFile(b, 'utf8'));
  const berat = h.temuan.filter((t) => t.berat);
  const ringan = h.temuan.filter((t) => !t.berat);
  const tanda = berat.length ? 'GAGAL' : ringan.length ? 'cek' : 'OK   ';
  if (berat.length) adaBerat = true;

  console.log(
    `\n${tanda}  ${h.nama}\n` +
      `       ${h.total} kata, ${h.kalimat} kalimat, rerata ${h.rerata.toFixed(1)} kata ` +
      `(simpangan ${h.simpangan.toFixed(1)}), ${h.partikel} partikel`
  );
  for (const t of h.temuan) console.log(`       ${t.berat ? '!' : '~'} ${t.pesan}`);
}

console.log(adaBerat ? '\nAda temuan berat. Perbaiki dulu.' : '\nTidak ada temuan berat.');
process.exit(adaBerat ? 1 : 0);
}
