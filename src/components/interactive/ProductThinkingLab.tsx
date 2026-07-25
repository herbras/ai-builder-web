'use client';

import { useState } from 'react';

// ── Data Types ──────────────────────────────────────────────

interface CaseStudy {
  id: string;
  name: string;
  tagline: string;
  problem: {
    narrative: string;
    painPoints: string[];
    teaching: string;
  };
  desire: {
    narrative: string;
    outcomes: string[];
    teaching: string;
  };
  bridge: {
    narrative: string;
    tech: string[];
    insight: string;
  };
  prompt: string;
  setupHint: string;
}

// ── Case Study Data ─────────────────────────────────────────

const cases: CaseStudy[] = [
  {
    id: 'shrinkwrap',
    name: 'ShrinkWrap',
    tagline: 'Kompresi foto batch di browser',
    problem: {
      narrative:
        'Kamu fotografer event. Habis motret nikahan, punya 2000+ foto, total 47GB. Client minta semua foto untuk web gallery. Tapi upload 47GB? Nggak mungkin. Compress satu-satu pakai Photoshop? Sebulan baru selesai.',
      painPoints: [
        'File foto terlalu besar untuk dikirim atau upload',
        'Kompres manual satu-satu memakan waktu berminggu-minggu',
        'Tools yang ada ribet, berbayar, atau butuh install software berat',
        'Upload ke server pihak ketiga = risiko privasi (foto pre-wedding, dll)',
      ],
      teaching:
        'Ada TUJUAN yang jelas (kirim foto ke client) dan HAMBATAN yang spesifik (file terlalu besar, proses manual lama). Ini masalah yang valid karena kamu bisa tunjuk SIAPA yang ngalamin dan KAPAN.',
    },
    desire: {
      narrative:
        'Drag satu folder ke browser \u2192 pilih mode (Web Gallery atau Archive) \u2192 klik satu tombol \u2192 semua foto terkompres \u2192 download ZIP. Selesai dalam hitungan menit, bukan minggu. Dan semua proses di browser kamu sendiri \u2014 nggak ada foto yang ke-upload kemana-mana.',
      outcomes: [
        'Proses batch: ribuan foto sekali klik',
        'Dua mode: agresif (web, max 1MB) dan moderat (print quality, max 5MB)',
        'Download semua hasil sebagai satu file ZIP',
        'Privasi aman: semua di browser, zero upload',
      ],
      teaching:
        'Sisi Sana nggak nyebut teknologi satupun. Cuma ngomong tentang PENGALAMAN yang diinginkan. "Drag folder, klik, selesai." Ini yang user peduli \u2014 bukan Canvas API atau JSZip.',
    },
    bridge: {
      narrative:
        'Sekarang baru kita pikirin caranya. Browser modern punya Canvas API yang bisa resize dan kompres gambar. Kita bisa proses semuanya di client-side tanpa backend.',
      tech: [
        'React + Vite untuk UI cepat',
        'HTML5 Canvas API atau browser-image-compression library',
        'JSZip untuk bundling hasil jadi ZIP',
        'Tailwind CSS untuk styling (dark mode, professional look)',
      ],
      insight:
        'Bridge = kombinasi teknologi + pendekatan. Kamu baru boleh mikirin ini SETELAH kedua sisi sungai (masalah dan keinginan) jelas. Kalau langsung loncat ke "pakai Canvas API", kamu mungkin solve masalah yang salah.',
    },
    prompt: `Context: Kamu adalah full-stack developer yang membuat web application untuk kompresi foto batch. App ini harus berjalan di browser (client-side) tanpa perlu backend, menggunakan library browser-image-compression atau canvas API.

Tech Stack:
- React + Vite
- Tailwind CSS untuk styling
- browser-image-compression library (atau native Canvas API kalau tidak bisa install package)
- JSZip untuk download batch (banyak file jadi 1 zip)

Brand & UI:
- Dark mode: bg-[#1a1a1a], text-gray-100
- Accent: amber #D4A373 untuk button dan progress bar
- Font: Inter atau system-ui
- Feel: Professional tool, bukan consumer app. Banyak whitespace, clean.

Fitur yang Harus Ada:

1. DROPZONE UTAMA
   - Area besar di tengah: "Drop folder foto di sini atau klik browse"
   - Accept: .jpg, .jpeg, .png, .webp
   - Support multiple files (batch processing)
   - Preview thumbnail kecil tiap foto yang di-upload

2. SETTINGS PANEL
   - Toggle mode: "Web Gallery" (agresif kompresi, max 1MB) vs "Archive" (moderat, max 5MB, tetap print-quality)
   - Slider quality: 0.1 - 1.0 (default 0.8)
   - Info: "Estimasi penghematan: ~85%"

3. PROCESSING AREA
   - List file: Nama file | Original Size | New Size | Status (queued/processing/done)
   - Progress bar overall (amber color)
   - Button "Kompres Semua" (primary, amber)

4. RESULT & DOWNLOAD
   - Total space saved: "Hemat 43.2GB dari 47GB"
   - Button "Download Semua (ZIP)"
   - Button "Clear & Mulai Lagi"

5. SAFETY FEATURES
   - Original file tidak dihapus/dioverwrite
   - Warning kalau file >100MB (bisa crash browser)

Constraints:
- Semua proses di client/browser (tidak ada upload ke server)
- Responsive: Desktop priority, tapi tetap usable di mobile
- Loading state jelas (foto besar butuh waktu)
- Error handling: "File corrupt/tidak support" ditandai merah, tidak stop proses batch

Bikin satu file App.jsx lengkap yang bisa langsung di-copy ke project Vite React.`,
    setupHint:
      'npm create vite@latest shrinkwrap -- --template react && cd shrinkwrap && npm install browser-image-compression jszip && npm run dev',
  },
  {
    id: 'boothbias',
    name: 'Booth Bias',
    tagline: 'Foto bareng idola K-pop / Anime',
    problem: {
      narrative:
        'Fan K-pop pengen banget foto bareng Mingyu SEVENTEEN di depan Namsan Tower. Tapi tiket ke Korea 15 juta, visa ribet, dan fanmeet sold out dalam 3 detik. Nyari jasa edit foto di Twitter hasilnya kadang creepy kayak stiker ditempel.',
      painPoints: [
        'Tiket fanmeet mahal (5jt+) dan sold out cepat',
        'Jasa edit foto custom mahal (50-100rb/foto) dan nunggu 2 hari',
        'Hasil edit sering nggak natural \u2014 lighting beda, angle aneh',
        'Gen Z pengen foto buat profile picture / IG story yang kelihatan real',
      ],
      teaching:
        'Masalahnya EMOSIONAL: "Pengen foto bareng idola tapi nggak bisa." Banyak produk sukses karena solve kebutuhan emosional, bukan cuma fungsional. Kamu bisa buktiin ini ada karena jutaan fan DI INDONESIA ngeluarin uang buat fandom setiap hari.',
    },
    desire: {
      narrative:
        'Upload foto selfie di kamar, pilih template "Coffee Date with Bias", 10 detik langsung dapat foto HD: kamu duduk di seberang meja sama idola, lighting sama, angle natural, background aesthetic cafe Korea. Langsung bisa post tanpa takut di-bully "editannya jelek".',
      outcomes: [
        'Upload selfie \u2192 pilih template \u2192 10 detik jadi',
        'Hasil natural: lighting match, angle pas, HD quality',
        'Template banyak: cafe Korea, konser, mirror selfie, prewed, dll',
        'Langsung share ke IG Story, WA, TikTok',
      ],
      teaching:
        'Lagi-lagi: nol teknologi di Sisi Sana. User nggak peduli kamu pakai Canvas API atau AI model. Mereka peduli: "Hasilnya natural nggak? Bisa langsung post nggak?"',
    },
    bridge: {
      narrative:
        'Kita pakai pendekatan photo composite: template background + foto user di-overlay pakai Canvas. Nggak perlu AI generative yang berat \u2014 drag-resize foto ke slot template sudah cukup untuk MVP.',
      tech: [
        'React + Vite + Tailwind CSS (pastel Gen Z aesthetic)',
        'HTML5 Canvas untuk composite foto',
        'html2canvas untuk screenshot/export hasil akhir',
        'face-api.js (opsional) untuk auto-center wajah',
      ],
      insight:
        'Untuk MVP, kamu NGGAK PERLU AI canggih. Simple overlay + template yang bagus sudah cukup. Mulai simple, validasi dulu apakah orang mau pakai. Baru iterasi tambah fitur AI.',
    },
    prompt: `Context: Kamu adalah frontend developer yang membuat web app "Booth Bias" untuk Gen Z Indonesia. App ini memungkinkan user upload foto selfie, lalu digabung (composite) dengan template foto idola/K-pop/Anime menggunakan Canvas overlay.

Tech Stack:
- React + Vite + Tailwind CSS
- html2canvas (untuk screenshot hasil akhir)
- Native Canvas API untuk composite

Brand & UI (Gen Z Aesthetic):
- Color: Soft pastel (Lavender #E6E6FA, Baby Pink #FFD1DC, Mint #AAF0D1) dengan accent Gold #FFD700
- Font: Poppins atau Quicksand (rounded, friendly)
- Style: Y2K meets K-pop fanpage. Rounded corner, gradient.
- Dark mode option

Fitur Utama:

1. HERO SECTION
   - Headline: "Foto Bareng Bias, Gak Perlu ke Korea"
   - Tombol CTA besar: "Mulai Foto" (gradient pink-purple)

2. UPLOAD AREA
   - Dropzone besar dengan icon kamera
   - Preview foto yang diupload (square crop)
   - Tips: "Pakai foto setengah badan, lighting terang, background polos"

3. TEMPLATE GALLERY (Grid)
   - Kategori tab: K-Pop | Anime | Actor | Custom
   - Template card: preview + contoh hasil
   - Template examples:
     * "Coffee Date di Gangnam" (slot kiri-kanan meja cafe)
     * "Konser Bareng" (slot di depan barrier)
     * "Mirror Selfie" (dua slot cermin aesthetic)

4. EDITOR SIMPLE (Canvas Area)
   - Foto user bisa di-drag, resize, rotate untuk pas di slot template
   - Brightness/Contrast slider biar match lighting template

5. RESULT & SHARE
   - Preview final image (high res)
   - Button "Download HD"
   - Button "Copy to Clipboard"
   - Watermark kecil "BoothBias.ai" di pojok

Constraints:
- Mobile-first (Gen Z mainnya di HP)
- Semua proses di client-side
- Fast loading: Template images lazy load
- Responsive

Bikin dalam satu file App.jsx lengkap yang bisa langsung di-copy ke project React.`,
    setupHint:
      'npm create vite@latest boothbias -- --template react && cd boothbias && npm install html2canvas && npm run dev',
  },
  {
    id: 'stikerpack',
    name: 'Stiker Pack Gue',
    tagline: 'Stiker WhatsApp dari wajah sendiri',
    problem: {
      narrative:
        'Pengen punya stiker WhatsApp pakai wajah sendiri, pacar, atau anak buat bikin grup keluarga rame. Tapi jasa desain stiker custom mahal (200rb+ per pack) dan ribet bolak-balik revisi. Bikin sendiri? Harus belajar Photoshop dulu.',
      painPoints: [
        'Jasa desain stiker custom mahal (Rp200rb+/pack)',
        'Proses lama: brief \u2192 draft \u2192 revisi \u2192 revisi lagi',
        'Bikin sendiri butuh skill Photoshop/Illustrator',
        'Stiker bawaan WA generic \u2014 nggak personal',
      ],
      teaching:
        'Market ini JELAS ada: Indonesia termasuk pengguna stiker WA terbesar di dunia. Kamu nggak perlu riset pasar berbulan-bulan \u2014 cukup lihat seberapa banyak jasa "custom stiker WA" yang ada di Twitter/Instagram.',
    },
    desire: {
      narrative:
        'Upload 4-6 foto wajah, pilih tema ("Cowo Galau", "Bunda Corla", "Anak Skripsian"), langsung generate 12 stiker pack siap upload ke WhatsApp. 5 menit jadi. Bisa juga buat gift: "Ini stiker muka kamu buat aku."',
      outcomes: [
        'Upload foto \u2192 pilih tema \u2192 12 stiker langsung jadi',
        'Background otomatis dihapus (transparan)',
        'Tema-tema relatable: galau, healing, kerja, skripsian',
        'Export langsung format stiker WA (.webp)',
      ],
      teaching:
        'Perhatikan: Sisi Sana menyebut ANGKA spesifik ("12 stiker", "5 menit") dan USE CASE ("buat gift"). Semakin konkret Sisi Sana kamu, semakin mudah kamu build dan validasi.',
    },
    bridge: {
      narrative:
        'Hapus background pakai remove.bg API (gratis 50 calls/bulan), tambahin text/border/overlay pakai Canvas API, lalu export sebagai PNG sequence. Bisa di-convert ke format stiker WA.',
      tech: [
        'React + Vite + Tailwind CSS',
        'remove.bg API atau rembg (self-hosted) untuk hapus background',
        'Canvas API untuk overlay text, border, dan sticker frame',
        'Export PNG sequence atau .webp untuk format WA stiker',
      ],
      insight:
        'Kunci produk ini bukan teknologinya (Canvas API simpel) tapi TEMPLATE-nya. Investasi waktu kamu harusnya di bikin template tema yang relatable \u2014 itu value proposition utama.',
    },
    prompt: `Context: Kamu adalah frontend developer yang membuat web app "Stiker Pack Gue" - generator stiker WhatsApp dari foto wajah user. Target audience: Gen Z Indonesia yang suka stiker personal di WhatsApp.

Tech Stack:
- React + Vite + Tailwind CSS
- Canvas API untuk manipulasi gambar
- remove.bg API (atau background removal sederhana pakai Canvas)
- File download sebagai PNG (format stiker)

Brand & UI:
- Color: Fun & playful. Primary: emerald-500. Accent: amber untuk CTA.
- Font: Inter atau Nunito (rounded, friendly)
- Style: Colorful, banyak rounded corner, emoji sebagai visual

Fitur Utama:

1. UPLOAD AREA
   - Dropzone: "Upload 4-6 foto wajah kamu"
   - Grid preview foto yang di-upload
   - Auto crop ke square
   - Tips: "Foto close-up wajah, ekspresi beda-beda (senang, kaget, sedih, marah)"

2. PILIH TEMA (Grid Cards)
   - "Cowo Galau" (warna biru gelap, text sedih)
   - "Bunda Corla" (warna pink, text emak-emak)
   - "Anak Skripsian" (warna abu, text stress)
   - "Healing Mode" (warna hijau pastel, text calm)
   - "Custom" (user pilih warna + tulis text sendiri)
   - Setiap tema = set border/frame + text overlay berbeda

3. PREVIEW STIKER (Grid 3x4 = 12 stiker)
   - Foto wajah + background dihapus + frame tema + text overlay
   - 12 variasi: kombinasi ekspresi wajah x text lucu
   - Bisa edit text per stiker
   - Bisa drag reorder

4. EXPORT
   - Button "Download Semua (ZIP)" - 12 file PNG
   - Instruksi: "Cara upload ke WhatsApp: buka Sticker Maker app > import > done"
   - Preview: mockup stiker di chat WhatsApp (biar user excited)

Constraints:
- Mobile-first (user buka dari HP)
- Proses cepat (< 3 detik per foto)
- Hasil PNG transparan (background bersih)
- Fun, nggak serious - ini produk hiburan

Bikin satu file App.jsx lengkap yang bisa langsung di-copy ke project React.`,
    setupHint:
      'npm create vite@latest stikerpack -- --template react && cd stikerpack && npm install jszip && npm run dev',
  },
];

// ── Large Animated SVG Illustrations ────────────────────────

function IllustrationProblem() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 280 140" fill="none" aria-hidden="true" className="w-full max-w-md">
      {/* Person figure - confused */}
      <circle cx="60" cy="42" r="14" stroke="currentColor" strokeWidth="2.5" fill="currentColor" fillOpacity="0.06" />
      <line x1="60" y1="56" x2="60" y2="90" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="60" y1="68" x2="44" y2="80" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="60" y1="68" x2="76" y2="80" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="60" y1="90" x2="48" y2="115" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="60" y1="90" x2="72" y2="115" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />

      {/* Question marks floating around head */}
      <text x="40" y="28" fontSize="16" fontWeight="700" fill="currentColor" opacity="0.25">
        <animate attributeName="opacity" values="0.1;0.35;0.1" dur="2.8s" repeatCount="indefinite" />
        <animate attributeName="y" values="30;26;30" dur="2.8s" repeatCount="indefinite" />
        ?
      </text>
      <text x="72" y="22" fontSize="12" fontWeight="700" fill="currentColor" opacity="0.2">
        <animate attributeName="opacity" values="0.1;0.3;0.1" dur="3.2s" repeatCount="indefinite" begin="0.5s" />
        <animate attributeName="y" values="24;20;24" dur="3.2s" repeatCount="indefinite" begin="0.5s" />
        ?
      </text>

      {/* Scattered problem blocks */}
      <rect x="120" y="20" width="50" height="28" rx="6" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.04" strokeDasharray="4 3" />
      <rect x="185" y="15" width="50" height="28" rx="6" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.04" strokeDasharray="4 3">
        <animate attributeName="opacity" values="0.5;1;0.5" dur="3s" repeatCount="indefinite" begin="0.3s" />
      </rect>
      <rect x="130" y="65" width="50" height="28" rx="6" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.04" strokeDasharray="4 3">
        <animate attributeName="opacity" values="0.5;1;0.5" dur="3s" repeatCount="indefinite" begin="0.8s" />
      </rect>
      <rect x="200" y="58" width="50" height="28" rx="6" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.04" strokeDasharray="4 3">
        <animate attributeName="opacity" values="0.5;1;0.5" dur="3s" repeatCount="indefinite" begin="1.2s" />
      </rect>
      <rect x="155" y="105" width="60" height="22" rx="6" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.04" strokeDasharray="4 3">
        <animate attributeName="opacity" values="0.5;1;0.5" dur="3s" repeatCount="indefinite" begin="0.6s" />
      </rect>

      {/* Magnifying glass scanning */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="0,0; 15,-5; -10,8; 0,0" dur="5s" repeatCount="indefinite" />
        <circle cx="240" cy="110" r="18" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <line x1="253" y1="123" x2="268" y2="135" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <circle cx="240" cy="110" r="10" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.06">
          <animate attributeName="r" values="8;12;8" dur="3s" repeatCount="indefinite" />
          <animate attributeName="fillOpacity" values="0.03;0.08;0.03" dur="3s" repeatCount="indefinite" />
        </circle>
      </g>

      {/* Lines connecting chaos */}
      <line x1="145" y1="48" x2="185" y2="29" stroke="currentColor" strokeWidth="1" opacity="0.15" strokeDasharray="3 4">
        <animate attributeName="opacity" values="0.08;0.2;0.08" dur="4s" repeatCount="indefinite" />
      </line>
      <line x1="155" y1="93" x2="200" y2="72" stroke="currentColor" strokeWidth="1" opacity="0.15" strokeDasharray="3 4">
        <animate attributeName="opacity" values="0.08;0.2;0.08" dur="4s" repeatCount="indefinite" begin="1s" />
      </line>
    </svg>
  );
}

function IllustrationDesire() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 280 140" fill="none" aria-hidden="true" className="w-full max-w-md">
      {/* Mountain / Peak */}
      <path d="M20 130 L140 20 L260 130" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.03" strokeLinejoin="round" />
      <path d="M60 130 L140 50 L220 130" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.03" strokeLinejoin="round" opacity="0.4" />

      {/* Path up the mountain - dashed trail */}
      <path d="M80 125 Q100 100 110 85 Q120 70 130 55 Q135 45 140 30" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="5 4" strokeLinecap="round" opacity="0.3" />

      {/* Flag at the top */}
      <line x1="140" y1="20" x2="140" y2="45" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M140 20 L170 28 L140 36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="currentColor" fillOpacity="0.12">
        <animate attributeName="d" values="M140 20 L170 28 L140 36;M140 20 L168 30 L140 36;M140 20 L170 28 L140 36" dur="2s" repeatCount="indefinite" />
      </path>

      {/* Person walking up */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="0,0; 4,-3; 8,-6; 12,-9" dur="6s" repeatCount="indefinite" />
        <circle cx="95" cy="108" r="6" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.06" />
        <line x1="95" y1="114" x2="95" y2="126" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="95" y1="119" x2="88" y2="124" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="95" y1="119" x2="102" y2="124" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="95" y1="126" x2="89" y2="134" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <animate attributeName="x2" values="89;91;89" dur="0.8s" repeatCount="indefinite" />
        </line>
        <line x1="95" y1="126" x2="101" y2="134" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <animate attributeName="x2" values="101;99;101" dur="0.8s" repeatCount="indefinite" />
        </line>
      </g>

      {/* Sparkles around the flag */}
      <g>
        <line x1="175" y1="15" x2="175" y2="21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <animate attributeName="opacity" values="0;0.5;0" dur="2.5s" repeatCount="indefinite" />
        </line>
        <line x1="172" y1="18" x2="178" y2="18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <animate attributeName="opacity" values="0;0.5;0" dur="2.5s" repeatCount="indefinite" />
        </line>
      </g>
      <g>
        <line x1="185" y1="8" x2="185" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <animate attributeName="opacity" values="0;0.4;0" dur="3s" repeatCount="indefinite" begin="0.8s" />
        </line>
        <line x1="182" y1="11" x2="188" y2="11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <animate attributeName="opacity" values="0;0.4;0" dur="3s" repeatCount="indefinite" begin="0.8s" />
        </line>
      </g>
      <circle cx="165" cy="10" r="2" fill="currentColor">
        <animate attributeName="opacity" values="0;0.3;0" dur="2s" repeatCount="indefinite" begin="1.5s" />
        <animate attributeName="r" values="1;2.5;1" dur="2s" repeatCount="indefinite" begin="1.5s" />
      </circle>

      {/* Ground line */}
      <line x1="10" y1="130" x2="270" y2="130" stroke="currentColor" strokeWidth="1.5" opacity="0.15" />
    </svg>
  );
}

function IllustrationBridge() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 280 140" fill="none" aria-hidden="true" className="w-full max-w-md">
      {/* Left cliff */}
      <path d="M0 70 L0 140 L70 140 L70 70 L55 65 L15 65 Z" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <text x="22" y="105" fontSize="9" fontWeight="600" fill="currentColor" opacity="0.35" fontFamily="monospace">SINI</text>

      {/* Right cliff */}
      <path d="M210 70 L210 140 L280 140 L280 70 L265 65 L225 65 Z" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <text x="225" y="105" fontSize="9" fontWeight="600" fill="currentColor" opacity="0.35" fontFamily="monospace">SANA</text>

      {/* Water / gap */}
      <path d="M70 130 Q105 138 140 130 Q175 122 210 130" stroke="currentColor" strokeWidth="1" opacity="0.12" fill="none">
        <animate attributeName="d" values="M70 130 Q105 138 140 130 Q175 122 210 130;M70 130 Q105 122 140 130 Q175 138 210 130;M70 130 Q105 138 140 130 Q175 122 210 130" dur="4s" repeatCount="indefinite" />
      </path>
      <path d="M70 136 Q105 144 140 136 Q175 128 210 136" stroke="currentColor" strokeWidth="1" opacity="0.08" fill="none">
        <animate attributeName="d" values="M70 136 Q105 144 140 136 Q175 128 210 136;M70 136 Q105 128 140 136 Q175 144 210 136;M70 136 Q105 144 140 136 Q175 128 210 136" dur="4s" repeatCount="indefinite" begin="0.5s" />
      </path>

      {/* Bridge - draws itself */}
      <path d="M70 68 Q140 30 210 68" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none"
        strokeDasharray="180" strokeDashoffset="180">
        <animate attributeName="stroke-dashoffset" values="180;0;0;0;180" dur="5s" repeatCount="indefinite" keyTimes="0;0.3;0.5;0.7;1" />
      </path>
      {/* Bridge planks */}
      {[95, 115, 135, 155, 175].map((x, i) => {
        const y = 68 - Math.sin(((x - 70) / 140) * Math.PI) * 38;
        return (
          <line key={i} x1={x - 6} y1={y} x2={x + 6} y2={y} stroke="currentColor" strokeWidth="2" strokeLinecap="round"
            opacity="0" >
            <animate attributeName="opacity" values="0;0;0.3;0.3;0" dur="5s" repeatCount="indefinite"
              keyTimes="0;0.3;0.35;0.7;1" begin={`${i * 0.04}s`} />
          </line>
        );
      })}

      {/* Person crossing */}
      <g opacity="0">
        <animate attributeName="opacity" values="0;0;1;1;0" dur="5s" repeatCount="indefinite" keyTimes="0;0.35;0.4;0.65;0.7" />
        <animateTransform attributeName="transform" type="translate"
          values="0,0; 0,0; 70,-15; 130,0; 130,0"
          dur="5s" repeatCount="indefinite"
          keyTimes="0;0.35;0.5;0.65;1" />
        <circle cx="78" cy="52" r="7" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.06" />
        <line x1="78" y1="59" x2="78" y2="74" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="78" y1="65" x2="71" y2="71" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="78" y1="65" x2="85" y2="71" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="78" y1="74" x2="72" y2="82" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <animate attributeName="x2" values="72;74;72" dur="0.6s" repeatCount="indefinite" />
        </line>
        <line x1="78" y1="74" x2="84" y2="82" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <animate attributeName="x2" values="84;82;84" dur="0.6s" repeatCount="indefinite" />
        </line>
      </g>

      {/* Labels */}
      <text x="25" y="55" fontSize="8" fontWeight="600" fill="currentColor" opacity="0.2" fontFamily="monospace">MASALAH</text>
      <text x="218" y="55" fontSize="8" fontWeight="600" fill="currentColor" opacity="0.2" fontFamily="monospace">TUJUAN</text>
    </svg>
  );
}

function IllustrationPrompt() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 280 140" fill="none" aria-hidden="true" className="w-full max-w-md">
      {/* Terminal window */}
      <rect x="15" y="8" width="250" height="124" rx="8" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.03" />
      {/* Title bar */}
      <rect x="15" y="8" width="250" height="26" rx="8" fill="currentColor" fillOpacity="0.06" />
      <rect x="15" y="26" width="250" height="8" fill="currentColor" fillOpacity="0.06" />
      {/* Window dots */}
      <circle cx="30" cy="21" r="3.5" fill="currentColor" opacity="0.2" />
      <circle cx="42" cy="21" r="3.5" fill="currentColor" opacity="0.2" />
      <circle cx="54" cy="21" r="3.5" fill="currentColor" opacity="0.2" />
      {/* Title text */}
      <text x="140" y="24" textAnchor="middle" fontSize="9" fontWeight="500" fill="currentColor" opacity="0.3" fontFamily="monospace">prompt.txt</text>

      {/* Line 1 - context */}
      <text x="28" y="52" fontSize="10" fill="currentColor" opacity="0.5" fontFamily="monospace">
        Context: Kamu adalah developer...
        <animate attributeName="opacity" values="0;0.5;0.5" dur="3s" repeatCount="indefinite" />
      </text>

      {/* Line 2 - tech stack */}
      <text x="28" y="68" fontSize="10" fill="currentColor" opacity="0.4" fontFamily="monospace">
        Tech: React + Vite + Tailwind
        <animate attributeName="opacity" values="0;0;0.4;0.4" dur="3s" repeatCount="indefinite" keyTimes="0;0.2;0.35;1" />
      </text>

      {/* Line 3 - feature */}
      <text x="28" y="84" fontSize="10" fill="currentColor" opacity="0.4" fontFamily="monospace">
        Fitur: Dropzone, Settings...
        <animate attributeName="opacity" values="0;0;0;0.4;0.4" dur="3s" repeatCount="indefinite" keyTimes="0;0.2;0.4;0.55;1" />
      </text>

      {/* Line 4 - constraints */}
      <text x="28" y="100" fontSize="10" fill="currentColor" opacity="0.3" fontFamily="monospace">
        Constraints: Mobile-first...
        <animate attributeName="opacity" values="0;0;0;0;0.3;0.3" dur="3s" repeatCount="indefinite" keyTimes="0;0.2;0.4;0.55;0.7;1" />
      </text>

      {/* Blinking cursor */}
      <rect x="200" y="107" width="8" height="14" rx="1" fill="currentColor">
        <animate attributeName="opacity" values="0;0;0;0;1;0;1;0" dur="3s" repeatCount="indefinite" keyTimes="0;0.2;0.4;0.7;0.72;0.82;0.84;1" />
      </rect>

      {/* Chevron prompt on last line */}
      <text x="28" y="118" fontSize="12" fontWeight="700" fill="currentColor" opacity="0.3" fontFamily="monospace">
        &gt;
        <animate attributeName="opacity" values="0;0;0;0;0.3" dur="3s" repeatCount="indefinite" keyTimes="0;0.2;0.4;0.65;0.7" />
      </text>

      {/* Flying out: sparkle when generation starts */}
      <circle cx="245" cy="12" r="4" fill="currentColor">
        <animate attributeName="opacity" values="0;0;0;0;0.4;0" dur="3s" repeatCount="indefinite" keyTimes="0;0.2;0.4;0.7;0.85;1" />
        <animate attributeName="r" values="0;0;0;0;4;8" dur="3s" repeatCount="indefinite" keyTimes="0;0.2;0.4;0.7;0.85;1" />
      </circle>
    </svg>
  );
}

// ── Small header icons ──────────────────────────────────────

function IconProblem() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" /><line x1="16.5" y1="16.5" x2="21" y2="21" />
    </svg>
  );
}
function IconDesire() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 21 L4 3 L15 8 L4 13" fill="currentColor" fillOpacity="0.1" />
    </svg>
  );
}
function IconBridge() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M3 18 Q12 4 21 18" fill="none" />
      <line x1="3" y1="18" x2="3" y2="22" /><line x1="21" y1="18" x2="21" y2="22" />
    </svg>
  );
}
function IconPrompt() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="4 17 10 11 4 5" /><line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  );
}

// ── Step definitions ────────────────────────────────────────

const stepMeta = [
  { label: 'Masalah Apa?', sublabel: 'Sisi Sini \u2014 Pain yang nyata', Icon: IconProblem, Illustration: IllustrationProblem },
  { label: 'Maunya Apa?', sublabel: 'Sisi Sana \u2014 Dunia ideal', Icon: IconDesire, Illustration: IllustrationDesire },
  { label: 'Jembatannya?', sublabel: 'Solusi & Tech stack', Icon: IconBridge, Illustration: IllustrationBridge },
  { label: 'Prompt Siap Pakai', sublabel: 'Copy-paste ke AI', Icon: IconPrompt, Illustration: IllustrationPrompt },
];

// ── Component ───────────────────────────────────────────────

export default function ProductThinkingLab() {
  const [activeCase, setActiveCase] = useState(0);
  const [openSteps, setOpenSteps] = useState<Set<number>>(new Set([0]));
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedSetup, setCopiedSetup] = useState(false);

  const currentCase = cases[activeCase];

  function toggleStep(step: number) {
    setOpenSteps((prev) => {
      const next = new Set(prev);
      if (next.has(step)) next.delete(step);
      else next.add(step);
      return next;
    });
  }

  async function copyText(text: string, type: 'prompt' | 'setup') {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    if (type === 'prompt') {
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    } else {
      setCopiedSetup(true);
      setTimeout(() => setCopiedSetup(false), 2000);
    }
  }

  // ── Render helpers ──

  function Insight({ text }: { text: string }) {
    return (
      <div className="border-l-[3px] border-neutral-300 dark:border-neutral-600 pl-4 py-1 mt-4">
        <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-0.5">
          Pelajaran
        </p>
        <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
          {text}
        </p>
      </div>
    );
  }

  function BulletList({ items }: { items: string[] }) {
    return (
      <ul className="space-y-2 mt-3">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-3 text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-500" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    );
  }

  function renderStepContent(stepIndex: number) {
    const c = currentCase;

    switch (stepIndex) {
      case 0:
        return (
          <div>
            <p className="text-base text-neutral-800 dark:text-neutral-200 leading-relaxed">{c.problem.narrative}</p>
            <BulletList items={c.problem.painPoints} />
            <Insight text={c.problem.teaching} />
          </div>
        );
      case 1:
        return (
          <div>
            <p className="text-base text-neutral-800 dark:text-neutral-200 leading-relaxed">{c.desire.narrative}</p>
            <BulletList items={c.desire.outcomes} />
            <Insight text={c.desire.teaching} />
          </div>
        );
      case 2:
        return (
          <div>
            <p className="text-base text-neutral-800 dark:text-neutral-200 leading-relaxed">{c.bridge.narrative}</p>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {c.bridge.tech.map((t, i) => (
                <div key={i} className="rounded-lg bg-neutral-100 dark:bg-neutral-800 px-3 py-2.5 text-sm text-neutral-700 dark:text-neutral-300 font-mono leading-relaxed">
                  {t}
                </div>
              ))}
            </div>
            <Insight text={c.bridge.insight} />
          </div>
        );
      case 3:
        return (
          <div className="space-y-4">
            <p className="text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              Copy-paste prompt ini ke <strong className="text-neutral-900 dark:text-neutral-100">Google AI Studio</strong>, <strong className="text-neutral-900 dark:text-neutral-100">Claude</strong>, atau <strong className="text-neutral-900 dark:text-neutral-100">ChatGPT</strong>.
            </p>

            {/* Prompt block */}
            <div className="rounded-xl border border-neutral-700 bg-neutral-900 dark:bg-neutral-950 overflow-hidden">
              <div className="flex items-center justify-between border-b border-neutral-800 px-4 py-2.5">
                <span className="text-xs font-mono text-neutral-500">{c.name.toLowerCase()}.prompt</span>
                <button
                  onClick={() => copyText(c.prompt, 'prompt')}
                  className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all min-h-[36px] ${
                    copiedPrompt
                      ? 'bg-neutral-700 text-neutral-200'
                      : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                  }`}
                  aria-label={copiedPrompt ? 'Berhasil disalin' : 'Salin prompt'}
                >
                  {copiedPrompt ? (
                    <><CheckIcon /> Tersalin!</>
                  ) : (
                    <><CopyIcon /> Copy Prompt</>
                  )}
                </button>
              </div>
              <div className="max-h-72 overflow-y-auto p-4" tabIndex={0} role="region" aria-label="Isi prompt">
                <pre className="text-sm leading-6 text-neutral-400 whitespace-pre-wrap font-mono" style={{ background: 'transparent', border: 'none', padding: 0 }}>
                  {c.prompt}
                </pre>
              </div>
            </div>

            {/* Setup command */}
            <div className="rounded-lg bg-neutral-100 dark:bg-neutral-800/60 p-4">
              <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-2">Setup cepat</p>
              <div className="flex items-start gap-2">
                <code className="flex-1 text-xs font-mono text-neutral-500 dark:text-neutral-500 break-all leading-relaxed">{c.setupHint}</code>
                <button
                  onClick={() => copyText(c.setupHint, 'setup')}
                  className="shrink-0 rounded-md bg-neutral-200 dark:bg-neutral-700 px-2.5 py-1.5 text-xs font-medium text-neutral-600 dark:text-neutral-300 hover:bg-neutral-300 dark:hover:bg-neutral-600 transition-colors min-h-[36px]"
                  aria-label={copiedSetup ? 'Tersalin' : 'Salin setup command'}
                >
                  {copiedSetup ? 'Tersalin!' : 'Copy'}
                </button>
              </div>
            </div>

            <Insight text='Kalau AI output-nya nggak sesuai, jangan buang dan mulai ulang. Tambahin konteks: "Yang tadi bagus, tapi tolong ubah [bagian ini] karena [alasan]." Iterasi lebih efektif daripada generate ulang dari nol.' />
          </div>
        );
      default:
        return null;
    }
  }

  return (
    <div className="my-10 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100" style={{ borderBottom: 'none', marginTop: 0, paddingBottom: 0 }}>
          Membedah Cara Berpikir Product Maker
        </h2>
        <p className="mt-2 text-base text-neutral-500 dark:text-neutral-400 leading-relaxed">
          Pilih satu studi kasus. Ikuti 4 langkah dari masalah sampai prompt siap pakai. Ini bukan tutorial bikin app &mdash; ini cara berpikir yang benar <em>sebelum</em> bikin app.
        </p>
      </div>

      {/* Case study selector */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" role="tablist" aria-label="Pilih studi kasus">
        {cases.map((c, i) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={activeCase === i}
            aria-controls={`panel-${c.id}`}
            id={`tab-${c.id}`}
            onClick={() => {
              setActiveCase(i);
              setOpenSteps(new Set([0]));
              setCopiedPrompt(false);
              setCopiedSetup(false);
            }}
            className={`text-left rounded-xl border p-5 transition-all ${
              activeCase === i
                ? 'border-neutral-900 dark:border-neutral-200 bg-neutral-900 dark:bg-neutral-100 shadow-beautiful-sm'
                : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:border-neutral-400 dark:hover:border-neutral-600'
            }`}
          >
            <p className={`text-base font-semibold leading-snug ${activeCase === i ? 'text-white dark:text-neutral-900' : 'text-neutral-900 dark:text-neutral-100'}`}>
              {c.name}
            </p>
            <p className={`mt-1 text-sm ${activeCase === i ? 'text-neutral-400 dark:text-neutral-500' : 'text-neutral-500 dark:text-neutral-400'}`}>
              {c.tagline}
            </p>
          </button>
        ))}
      </div>

      {/* Steps */}
      <div id={`panel-${currentCase.id}`} role="tabpanel" aria-labelledby={`tab-${currentCase.id}`} className="space-y-2">
        {stepMeta.map((step, i) => {
          const isOpen = openSteps.has(i);
          const { Icon, Illustration } = step;
          return (
            <div
              key={i}
              className={`rounded-xl border transition-colors ${
                isOpen
                  ? 'border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-900'
                  : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900'
              }`}
            >
              <button
                onClick={() => toggleStep(i)}
                className="flex w-full items-center gap-4 p-4 text-left"
                aria-expanded={isOpen}
                aria-controls={`step-${currentCase.id}-${i}`}
              >
                <div className={`shrink-0 transition-colors ${isOpen ? 'text-neutral-900 dark:text-neutral-100' : 'text-neutral-400 dark:text-neutral-500'}`}>
                  <Icon />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-base font-semibold text-neutral-900 dark:text-neutral-100">{step.label}</p>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">{step.sublabel}</p>
                </div>
                <svg
                  className={`w-5 h-5 shrink-0 text-neutral-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {isOpen && (
                <div id={`step-${currentCase.id}-${i}`} className="border-t border-neutral-100 dark:border-neutral-800 px-4 pb-5 pt-4">
                  {/* Large illustration */}
                  <div className="flex justify-center py-4 text-neutral-400 dark:text-neutral-500">
                    <Illustration />
                  </div>
                  {renderStepContent(i)}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div className="rounded-xl bg-neutral-100 dark:bg-neutral-800/50 p-5">
        <p className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">Pola yang Sama, Produk Beda</p>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Ketiga studi kasus pakai pola pikir yang sama: <strong className="text-neutral-800 dark:text-neutral-200">Masalah</strong> (siapa yang sakit) &rarr; <strong className="text-neutral-800 dark:text-neutral-200">Keinginan</strong> (dunia ideal, tanpa nyebut tech) &rarr; <strong className="text-neutral-800 dark:text-neutral-200">Jembatan</strong> (baru pilih tools) &rarr; <strong className="text-neutral-800 dark:text-neutral-200">Prompt</strong> (terjemahkan ke instruksi AI). Coba terapkan ke ide kamu sendiri.
        </p>
      </div>
    </div>
  );
}

// ── Small Icons ─────────────────────────────────────────────

function CopyIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}
