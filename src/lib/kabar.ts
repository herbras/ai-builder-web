import type { CollectionEntry } from 'astro:content';

export type Kabar = CollectionEntry<'kabar'>;

/**
 * Loader `glob` memberi id berupa nama berkas tanpa ekstensi
 * ("2026-07-23-ketahuan-nyontek"). Tanggal di depan berguna buat mengurutkan
 * berkas di Obsidian, tapi di URL cuma bikin panjang, jadi dipotong.
 */
export function keSlug(id: string): string {
  return id.replace(/\.mdx?$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, '');
}

export function urutTerbaru(entri: Kabar[]): Kabar[] {
  return [...entri].sort((a, b) => b.data.terbit.getTime() - a.data.terbit.getTime());
}

/**
 * Perkiraan waktu baca. 200 kata per menit itu angka wajar buat teks Indonesia
 * non-teknis. Markup, URL, dan frontmatter dibuang dulu supaya tautan panjang
 * tidak dihitung sebagai bacaan.
 */
export function menitBaca(markdown: string): number {
  const prosa = markdown
    .replace(/^---[\s\S]*?\n---\n/, '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`]/g, ' ');
  const kata = prosa.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(kata / 200));
}

const BULAN = new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' });

/**
 * Kelompokkan per bulan. Arsip newsletter dibaca sebagai runtutan waktu, dan
 * daftar 20 baris tanpa pemisah bikin orang kehilangan tempat.
 */
export function kelompokPerBulan(entri: Kabar[]): { bulan: string; isi: Kabar[] }[] {
  const peta = new Map<string, Kabar[]>();
  for (const e of urutTerbaru(entri)) {
    const kunci = BULAN.format(e.data.terbit);
    if (!peta.has(kunci)) peta.set(kunci, []);
    peta.get(kunci)!.push(e);
  }
  return [...peta.entries()].map(([bulan, isi]) => ({ bulan, isi }));
}
