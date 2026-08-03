#!/usr/bin/env bun
/**
 * Terjemahkan edisi Ben's Bites yang masih mentah ke Bahasa Indonesia.
 *
 *   bun run kabar:terjemah              # semua yang belum diterjemahkan
 *   bun run kabar:terjemah --batas 3    # tiga teratas saja
 *   bun run kabar:terjemah --model X    # coba model lain
 *
 * Butuh OPENCODE_API_KEY. Endpoint OpenCode Go itu OpenAI-compatible, jadi
 * skrip ini cuma memanggil /chat/completions biasa. Ganti ke penyedia lain
 * yang ikut spesifikasi OpenAI cukup dengan menyetel OPENCODE_BASE_URL.
 *
 * Aturan tulisnya TIDAK ditanam di sini. Dia dibaca dari berkas yang sama
 * yang dipakai manusia waktu menerjemahkan manual (.claude/skills dan
 * .claude/commands). Jadi mesin dan orang mengikuti aturan yang sama persis,
 * dan memperbaiki aturannya cukup di satu tempat.
 */

import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { periksa } from './periksa-slop.mjs';

const AKAR = new URL('..', import.meta.url).pathname;
const KABAR = join(AKAR, 'kabar-ai');
const MENTAH = join(KABAR, '_mentah');

const BASE_URL = process.env.OPENCODE_BASE_URL ?? 'https://opencode.ai/zen/go/v1';
const API_KEY = process.env.OPENCODE_API_KEY;

const arg = (nama, bawaan) => {
  const i = process.argv.indexOf(`--${nama}`);
  return i !== -1 && process.argv[i + 1] ? process.argv[i + 1] : bawaan;
};

/**
 * Model utama dan cadangannya.
 *
 * kimi-k3 dipilih duluan karena model reasoning dan hasil tulisannya lebih
 * rapi. Tapi lewat OpenCode Go dia TERUKUR tidak sanggup menyelesaikan
 * pekerjaan sepanjang ini. Yang sudah diuji:
 *
 *   prompt sistem 67KB + balasan pendek        -> berhasil
 *   prompt sistem 57KB + satu edisi penuh      -> gagal
 *   dengan max_tokens, tanpa max_tokens        -> gagal dua-duanya
 *   empat percobaan ulang dengan jeda naik     -> gagal semua
 *
 * Jadi bukan soal ukuran masukan, dan bukan sekadar labil. Dia putus waktu
 * harus berpikir panjang lalu mengeluarkan ribuan token sekaligus.
 *
 * Karena itu ada cadangan otomatis. Kalau kimi-k3 pulih suatu saat, dia yang
 * dipakai tanpa perlu mengubah apa pun. Kalau tidak, terjemahannya tetap
 * jalan alih-alih cron-nya diam-diam berhenti berguna.
 */
const MODEL = arg('model', process.env.KABAR_MODEL ?? 'kimi-k3');
const MODEL_CADANGAN = process.env.KABAR_MODEL_CADANGAN ?? 'deepseek-v4-pro';
const BATAS = Number(arg('batas', '0')) || Infinity;

// Kalau modelnya sendiri yang bermasalah (kunci mati, model ditarik,
// provider tumbang), semua edisi bakal gagal dengan sebab yang sama.
// Tanpa rem ini skripnya menghantam dua puluh kali berturut-turut lalu
// melapor "17 gagal", padahal sebabnya satu dan sudah jelas sejak awal.
const BATAS_GAGAL_BERUNTUN = 3;

if (!API_KEY) {
  console.error('OPENCODE_API_KEY belum diset.');
  process.exit(1);
}

// ─── Aturan tulis ────────────────────────────────────────────────────────────

async function muatAturan() {
  const [skill, banlist, perintah] = await Promise.all([
    readFile(join(AKAR, '.claude/skills/anti-slop-writing-id/SKILL.md'), 'utf8'),
    readFile(join(AKAR, '.claude/skills/anti-slop-writing-id/references/vocabulary-banlist.md'), 'utf8'),
    readFile(join(AKAR, '.claude/commands/kabar-terjemah.md'), 'utf8'),
  ]);

  return [
    'Kamu penerjemah Bahasa Indonesia untuk arsip internal newsletter AI.',
    'Ikuti dua dokumen berikut. Keduanya mengikat.',
    '\n===== ATURAN MENULIS BAHASA INDONESIA =====\n',
    skill,
    '\n===== KOSAKATA TERLARANG =====\n',
    banlist,
    '\n===== ATURAN KHUSUS TUGAS INI =====\n',
    perintah,
    '\n===== BENTUK KELUARAN =====\n',
    'Balas HANYA isi berkas markdown hasil terjemahan, mulai dari `---`',
    'frontmatter sampai catatan kaki. Tanpa pengantar, tanpa penutup, tanpa',
    'pagar kode yang membungkus seluruh berkas.',
  ].join('\n');
}

// ─── Panggil model ───────────────────────────────────────────────────────────

/**
 * Sebagian model di OpenCode Go labil, bukan tidak mampu. kimi-k3 diuji
 * bergantian membalas `provider_rate_limit_exceeded` dan HTTP 400
 * "Upstream request failed" untuk permintaan yang sama persis, lalu berhasil
 * di percobaan berikutnya tanpa ada yang diubah. Prompt 50 ribu karakter juga
 * lolos, jadi ini memang bukan soal batas konteks.
 *
 * Karena itu kegagalan sementara ditunggu, bukan dianggap vonis. Jedanya naik
 * supaya tidak justru memperparah rate limit yang sedang terjadi.
 */
const GALAT_SEMENTARA = /rate.?limit|upstream|timeout|overload|502|503|504|temporar/i;
const jeda = (ms) => new Promise((r) => setTimeout(r, ms));

/** Model yang sedang dipakai. Berpindah ke cadangan kalau utamanya menyerah. */
let modelAktif = MODEL;

async function terjemahkan(sistem, mentah, meta, perbaikan = null) {
  const urutan = modelAktif === MODEL_CADANGAN ? [MODEL_CADANGAN] : [modelAktif, MODEL_CADANGAN];

  let galatTerakhir;
  for (const model of urutan) {
    for (let coba = 1; coba <= 3; coba += 1) {
      try {
        const hasil = await sekaliPanggil(sistem, mentah, meta, perbaikan, model);
        if (model !== modelAktif) {
          console.log(`    pindah ke cadangan: ${model}`);
          // Sekali pindah, seterusnya pakai cadangan. Tanpa ini tiap edisi
          // mengulang kegagalan yang sama dari awal, dan sepuluh edisi berarti
          // tiga puluh percobaan sia-sia sebelum sampai ke model yang jalan.
          modelAktif = model;
        }
        return hasil;
      } catch (e) {
        galatTerakhir = e;
        if (!GALAT_SEMENTARA.test(e.message) || coba === 3) break;
        const tunggu = coba * 20_000;
        console.log(`    ${model} sementara (${coba}/2), tunggu ${tunggu / 1000}s`);
        await jeda(tunggu);
      }
    }
  }
  throw galatTerakhir;
}

async function sekaliPanggil(sistem, mentah, meta, perbaikan, model) {
  const res = await fetch(`${BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model,
      // Sedikit di atas nol. Nol bikin kalimatnya seragam dan datar, dan
      // keseragaman irama justru pelanggaran utama aturan anti-slop.
      temperature: 0.7,
      messages: [
        { role: 'system', content: sistem },
        {
          role: 'user',
          content: [
            `Terjemahkan edisi berikut. Tanggal terbit ${meta.terbit}.`,
            `Tautan asli: ${meta.tautan}`,
            `Judul asli: ${meta.judul_asli}`,
            '',
            'Frontmatter keluaran wajib berisi: judul (terjemahan natural,',
            'bukan harfiah), judul_asli, sumber, tautan, terbit, diterjemahkan',
            `(${new Date().toISOString().slice(0, 10)}), status: selesai.`,
            '',
            '--- NASKAH ---',
            meta.isi,
          ].join('\n'),
        },
        // Putaran perbaikan: hasil sebelumnya dikembalikan bersama temuan yang
        // spesifik. Menyebut pelanggarannya jauh lebih berhasil daripada
        // menyuruh "tolong perbaiki", karena modelnya jadi tahu apa yang
        // dinilai dan tidak menulis ulang bagian yang sudah benar.
        ...(perbaikan
          ? [
              { role: 'assistant', content: perbaikan.sebelumnya },
              {
                role: 'user',
                content: [
                  'Terjemahan di atas melanggar aturan berikut:',
                  ...perbaikan.temuan.map((t) => `- ${t}`),
                  '',
                  'Tulis ulang seluruh berkas dengan pelanggaran itu hilang.',
                  'Jangan ubah bagian yang sudah benar, jangan ubah tautan,',
                  'angka, nama model, atau tanggal. Balas hanya isi berkasnya.',
                ].join('\n'),
              },
            ]
          : []),
      ],
    }),
    signal: AbortSignal.timeout(300_000),
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`);
  }

  const data = await res.json();
  const teks = data.choices?.[0]?.message?.content;
  if (!teks) throw new Error('Model balas tanpa isi');

  // Sebagian model tetap membungkus seluruh jawaban dalam pagar kode
  // walaupun sudah diminta jangan. Dilepas kalau pagarnya membungkus semua.
  return teks
    .trim()
    .replace(/^```(?:markdown|md)?\n([\s\S]*)\n```$/, '$1')
    .trim();
}

// ─── Bantu ───────────────────────────────────────────────────────────────────

function pisahFrontmatter(teks) {
  const m = teks.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) return { fm: {}, isi: teks };
  const fm = {};
  for (const baris of m[1].split('\n')) {
    const k = baris.match(/^(\w+):\s*"?(.*?)"?\s*$/);
    if (k) fm[k[1]] = k[2];
  }
  return { fm, isi: m[2] };
}

const keSlug = (s) =>
  s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);

// ─── Jalan ───────────────────────────────────────────────────────────────────

/**
 * Kumpulkan edisi sumber yang SUDAH punya terjemahan.
 *
 * Kuncinya nama berkas mentahnya, BUKAN nama berkas keluaran. Ini pelajaran
 * mahal: dulu dedup-nya membandingkan nama berkas hasil, padahal nama itu
 * diturunkan dari judul terjemahan. Tiap model bikin judul beda ("Ada Inkling
 * Nih" vs "Dapat Firasat soal Inkling"), jadi satu edisi yang sama bisa
 * diterjemahkan dua kali dan lolos tanpa ketahuan.
 *
 * Berkas terjemahan lama yang ditulis tangan belum punya `sumber_berkas`,
 * jadi awalan tanggal dipakai sebagai cadangan. Ben's Bites terbit paling
 * banyak sekali per hari, jadi tanggal itu kunci alami yang aman.
 */
async function petaSudahDiterjemahkan() {
  const berkas = (await readdir(KABAR).catch(() => [])).filter(
    (f) => f.endsWith('.md') && f !== 'README.md'
  );
  const sumber = new Set();
  const tanggal = new Set();

  for (const f of berkas) {
    const { fm } = pisahFrontmatter(await readFile(join(KABAR, f), 'utf8'));
    if (fm.sumber_berkas) sumber.add(fm.sumber_berkas);
    const t = f.slice(0, 10);
    if (/^\d{4}-\d{2}-\d{2}$/.test(t)) tanggal.add(t);
  }
  return { sumber, tanggal };
}

const sistem = await muatAturan();
const mentah = (await readdir(MENTAH)).filter((f) => f.endsWith('.md')).sort().reverse();
const { sumber: sudahSumber, tanggal: sudahTanggal } = await petaSudahDiterjemahkan();

let dikerjakan = 0;
let gagal = 0;
let dilewati = 0;
let gagalBeruntun = 0;

for (const nama of mentah) {
  if (dikerjakan >= BATAS) break;
  if (gagalBeruntun >= BATAS_GAGAL_BERUNTUN) {
    console.error(
      `\nBerhenti: ${gagalBeruntun} kegagalan beruntun. ` +
        `Kemungkinan besar modelnya (${modelAktif} + cadangan ${MODEL_CADANGAN}) atau kuncinya yang bermasalah, bukan naskahnya.`
    );
    break;
  }

  const teks = await readFile(join(MENTAH, nama), 'utf8');
  const { fm, isi } = pisahFrontmatter(teks);
  const tgl = nama.slice(0, 10);

  // Tiga saringan, dicek SEBELUM memanggil model supaya tidak ada token
  // terbuang buat pekerjaan yang sudah pernah dilakukan.
  if (fm.status === 'sudah-diterjemahkan' || sudahSumber.has(nama) || sudahTanggal.has(tgl)) {
    dilewati += 1;
    continue;
  }

  console.log(`\n[${modelAktif}] ${nama}`);

  try {
    let hasil = await terjemahkan(sistem, teks, { ...fm, isi });

    // Uji terukur: dua model yang dibandingkan sama-sama menghasilkan
    // pelanggaran di percobaan pertama (keduanya memakai "di mana" sebagai
    // kata ganti relatif). Jadi satu tembakan memang tidak cukup. Temuannya
    // dikembalikan ke model dengan sebutan yang tepat, bukan disuruh
    // "perbaiki" secara umum.
    for (let putaran = 1; putaran <= 2; putaran += 1) {
      const berat = periksa(nama, hasil).temuan.filter((t) => t.berat);
      if (berat.length === 0) break;
      console.log(`  perbaikan ${putaran}: ${berat.map((t) => t.pesan).join('; ')}`);
      hasil = await terjemahkan(sistem, teks, { ...fm, isi }, {
        sebelumnya: hasil,
        temuan: berat.map((t) => t.pesan),
      });
    }

    const sisa = periksa(nama, hasil).temuan.filter((t) => t.berat);
    if (sisa.length > 0) {
      console.error(`  DITOLAK, masih melanggar: ${sisa.map((t) => t.pesan).join('; ')}`);
      gagalBeruntun += 1;
      gagal += 1;
      continue;
    }

    const { fm: fmHasil } = pisahFrontmatter(hasil);
    const judul = fmHasil.judul || fm.judul_asli || tgl;
    const berkas = `${tgl}-${keSlug(judul)}.md`;

    // Jejak sumbernya ditanam di keluaran supaya putaran berikutnya bisa
    // dedup dengan pasti, tidak lagi menebak lewat kemiripan judul.
    const berjejak = hasil.includes('sumber_berkas:')
      ? hasil
      : hasil.replace(/^---\n/, `---\nsumber_berkas: "${nama}"\n`);

    await writeFile(join(KABAR, berkas), berjejak.endsWith('\n') ? berjejak : `${berjejak}\n`, 'utf8');
    await writeFile(
      join(MENTAH, nama),
      teks.replace(/^status: belum-diterjemahkan$/m, 'status: sudah-diterjemahkan'),
      'utf8'
    );
    sudahSumber.add(nama);
    sudahTanggal.add(tgl);
    console.log(`  -> ${berkas}`);
    dikerjakan += 1;
    gagalBeruntun = 0;
  } catch (e) {
    console.error(`  GAGAL: ${e.message}`);
    gagal += 1;
    gagalBeruntun += 1;
  }
}

if (dilewati > 0) console.log(`\n${dilewati} edisi dilewati (sudah punya terjemahan).`);

console.log(`\n${dikerjakan} diterjemahkan, ${gagal} gagal.`);
if (dikerjakan > 0) console.log('Jalankan `bun run kabar:periksa` untuk mengeceknya.');
process.exit(gagal > 0 && dikerjakan === 0 ? 1 : 0);
