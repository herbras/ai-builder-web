export type ToolingCategory = 'video' | 'social'

export type ToolingSpec = {
  id: string
  category: ToolingCategory
  title: string
  shortTitle: string
  description: string
  duration: string
  bestFor: string
  accent: 'mint' | 'violet' | 'coral' | 'sky' | 'lemon' | 'rose'
  spec: string
}

export const TOOLING_CATEGORIES: Array<{
  id: ToolingCategory
  label: string
  eyebrow: string
  description: string
}> = [
  {
    id: 'video',
    label: 'Spec Video AI',
    eyebrow: 'Dari ide sampai siap produksi',
    description: 'Biar AI ngerti isi video, urutan adegan, gaya visual, dan hasil akhir yang kamu mau.',
  },
  {
    id: 'social',
    label: 'Spec Medsos + AI',
    eyebrow: 'Dari satu ide jadi banyak konten',
    description: 'Biar postinganmu punya tujuan, suara yang konsisten, dan bukan sekadar ramai kata.',
  },
]

export const TOOLING_SPECS: ToolingSpec[] = [
  {
    id: 'faceless-explainer',
    category: 'video',
    title: 'Faceless Explainer',
    shortTitle: 'Jelasin topik tanpa tampil muka',
    description: 'Ubah artikel, catatan, atau satu topik rumit jadi video penjelasan yang enak diikuti.',
    duration: '45–90 detik',
    bestFor: 'Edukasi, konsep, how-to',
    accent: 'mint',
    spec: `Buat video faceless explainer dari bahan berikut.

BAHAN UTAMA
[TEMPEL ARTIKEL, CATATAN, ATAU TOPIK DI SINI]

PENONTON
- Siapa: [CONTOH: pemilik UMKM yang baru kenal AI]
- Yang sudah mereka tahu: [SEDIKIT / BELUM TAHU SAMA SEKALI]
- Setelah menonton, mereka harus paham: [SATU HASIL UTAMA]

BENTUK VIDEO
- Format: vertikal 9:16
- Durasi: 45–90 detik
- Tanpa talking head dan tanpa wajah manusia
- Visual dibuat dari tipografi, bentuk abstrak, diagram sederhana, dan data visual
- Bahasa Indonesia yang ringan; satu kalimat satu gagasan

ALUR CERITA
1. Buka dengan masalah yang langsung dikenali penonton.
2. Tunjukkan kenapa masalah itu penting.
3. Pecah penjelasan menjadi 3–5 bagian pendek.
4. Pakai contoh konkret sebelum memberi istilah.
5. Tutup dengan rangkuman satu kalimat dan satu tindakan berikutnya.

OUTPUT YANG WAJIB
1. Judul dan hook 3 detik pertama
2. Naskah voice-over per adegan
3. Arahan visual per adegan
4. Teks layar, maksimal 5 kata per baris dan 2 baris
5. Durasi setiap adegan
6. CTA penutup

Jangan mengarang data. Kalau ada informasi yang belum cukup, tandai sebagai [BUTUH DATA].`,
  },
  {
    id: 'short-video',
    category: 'video',
    title: 'Short Video 30 Detik',
    shortTitle: 'Bikin Reels, TikTok, atau Shorts',
    description: 'Spec video pendek dengan tiga hook sekaligus: visual, ucapan, dan teks layar.',
    duration: '15–30 detik',
    bestFor: 'Reels, TikTok, Shorts',
    accent: 'violet',
    spec: `Buat spec video pendek untuk [TIKTOK / REELS / SHORTS].

TOPIK
[APA YANG MAU DIBAHAS]

TUJUAN
[ORANG MENYIMPAN / KOMENTAR / KLIK / FOLLOW]

PENONTON
[SIAPA MEREKA + MASALAH YANG SEDANG MEREKA RASAKAN]

ATURAN PRODUKSI
- Format vertikal 9:16
- Durasi maksimal 30 detik
- Tampilkan hasil atau konflik sejak detik pertama
- Detik 0–3 wajib punya visual hook + verbal hook + text overlay
- Ganti komposisi atau fokus visual setiap 2–4 detik
- Subtitle maksimal 2 baris, 3–5 kata per baris
- Tone: [SANTAI / TAJAM / HANGAT / LUCU]

STRUKTUR
- 0–3 detik: masalah atau hasil akhir
- 3–10 detik: kenapa ini penting
- 10–25 detik: solusi atau langkah yang bisa dicoba
- 25–30 detik: hasil + satu CTA

KELUARKAN DALAM TABEL
Kolom: waktu, voice-over, visual, teks layar, audio/SFX.

Terakhir, berikan 3 pilihan hook. Hindari pembukaan seperti “Halo guys” dan jangan menahan inti sampai akhir.`,
  },
  {
    id: 'talking-head-recut',
    category: 'video',
    title: 'Potong Video Panjang',
    shortTitle: 'Cari klip terbaik dari rekaman',
    description: 'Ambil momen yang tetap masuk akal walau penonton tidak melihat video panjangnya.',
    duration: '3–8 klip',
    bestFor: 'Podcast, webinar, kelas',
    accent: 'coral',
    spec: `Ubah transkrip video panjang berikut menjadi klip pendek yang bisa berdiri sendiri.

TRANSKRIP
[TEMPEL TRANSKRIP BESERTA TIMESTAMP JIKA ADA]

TARGET PLATFORM
[TIKTOK / REELS / SHORTS / LINKEDIN]

PILIH 3–8 MOMEN YANG PUNYA SALAH SATU INI
- Pendapat yang kuat
- Cerita mini dengan awal, konflik, dan hasil
- Tips yang langsung bisa dicoba
- Angka atau fakta yang mengejutkan
- Jawaban yang sering dicari penonton

UNTUK SETIAP KLIP, BERIKAN
1. Timestamp mulai dan selesai
2. Alasan momen ini layak dipotong
3. Hook baru untuk 3 detik pertama
4. Potongan transkrip yang dipakai
5. Teks judul di layar, maksimal 8 kata
6. Arahan crop, zoom, B-roll, dan subtitle
7. Caption pendek + CTA

Aturan penting: jangan memotong sampai arti ucapan berubah. Setiap klip harus bisa dimengerti tanpa konteks video aslinya.`,
  },
  {
    id: 'weekly-calendar',
    category: 'social',
    title: 'Kalender Konten 7 Hari',
    shortTitle: 'Rencanakan satu minggu konten',
    description: 'Bikin seminggu konten yang bervariasi, tetap satu arah, dan sesuai tujuan bisnis.',
    duration: '7 hari',
    bestFor: 'Brand dan personal brand',
    accent: 'sky',
    spec: `Buat kalender konten 7 hari untuk akun berikut.

KONTEKS AKUN
- Brand/nama: [NAMA]
- Yang dijual atau diperjuangkan: [PRODUK / JASA / GAGASAN]
- Penonton utama: [SIAPA]
- Platform: [INSTAGRAM / LINKEDIN / TIKTOK / X]
- Tujuan minggu ini: [AWARENESS / INTERAKSI / LEADS / PENJUALAN]
- Gaya bicara: [3 KATA, CONTOH: hangat, jujur, praktis]

PILAR KONTEN
1. [PILAR 1]
2. [PILAR 2]
3. [PILAR 3]

ATURAN
- Variasikan edukasi, cerita, bukti, interaksi, dan promosi.
- Promosi maksimal 1 dari 7 konten.
- Setiap konten hanya membawa satu gagasan utama.
- Jangan membuat klaim atau testimoni palsu.
- Sesuaikan format dan panjang dengan platform.

UNTUK SETIAP HARI, BERIKAN
1. Tujuan konten
2. Format
3. Hook
4. Isi utama dalam 3–5 poin
5. Ide visual faceless
6. CTA
7. Waktu pengerjaan perkiraan

Tutup dengan daftar aset yang bisa dibuat sekaligus agar produksinya lebih cepat.`,
  },
  {
    id: 'repurpose-engine',
    category: 'social',
    title: 'Mesin Repurpose',
    shortTitle: 'Satu bahan jadi banyak postingan',
    description: 'Pecah artikel, podcast, atau video panjang menjadi konten yang tetap terasa alami di tiap platform.',
    duration: '8–12 konten',
    bestFor: 'Hemat waktu produksi',
    accent: 'lemon',
    spec: `Pecah bahan panjang berikut menjadi kumpulan konten medsos.

BAHAN SUMBER
[TEMPEL ARTIKEL / TRANSKRIP / CATATAN / NEWSLETTER]

PLATFORM TUJUAN
[PILIH: INSTAGRAM, LINKEDIN, TIKTOK, X, YOUTUBE SHORTS]

SUARA BRAND
- Cara bicara: [CONTOH: seperti teman pintar yang tidak menggurui]
- Kata yang sering dipakai: [DAFTAR]
- Kata/gaya yang harus dihindari: [DAFTAR]

CARI CONTENT ATOMS
- Satu pendapat kuat
- Satu cerita lengkap
- Dua tips praktis
- Satu kesalahan umum
- Satu data atau fakta
- Satu pertanyaan pemancing diskusi

HASILKAN
- 2 posting teks
- 2 konsep carousel
- 3 naskah video pendek
- 3 ide Story atau posting interaksi

Setiap hasil harus punya hook, isi, visual faceless, dan CTA. Jangan sekadar menyalin kalimat yang sama; bentuk ulang agar cocok dengan kebiasaan membaca di platform tujuan.`,
  },
  {
    id: 'content-review',
    category: 'social',
    title: 'Review Konten Mingguan',
    shortTitle: 'Cari pola dari kontenmu sendiri',
    description: 'Minta AI membaca hasil minggu ini lalu memberi keputusan kecil untuk minggu depan.',
    duration: '15 menit',
    bestFor: 'Evaluasi tanpa ribet',
    accent: 'rose',
    spec: `Bantu aku mengevaluasi performa konten minggu ini.

DATA KONTEN
[TEMPEL TABEL: JUDUL, FORMAT, PLATFORM, REACH, LIKE, KOMENTAR, SHARE, SAVE, KLIK]

TUJUAN UTAMA AKUN
[AWARENESS / KOMUNITAS / LEADS / PENJUALAN]

KONTEKS TAMBAHAN
- Jumlah follower: [ANGKA]
- Frekuensi posting: [ANGKA]
- Hal yang berubah minggu ini: [JIKA ADA]

ANALISIS
1. Pilih 3 konten terbaik sesuai tujuan, bukan sekadar like terbanyak.
2. Cari pola pada hook, topik, format, visual, dan CTA.
3. Pilih 3 konten terlemah dan jelaskan kemungkinan penyebabnya.
4. Pisahkan fakta dari dugaan. Tandai dugaan dengan “Kemungkinan”.
5. Jangan menyimpulkan dari satu angka saja.

OUTPUT
- Ringkasan 5 kalimat dengan bahasa sederhana
- Yang diteruskan
- Yang dihentikan
- Yang diuji minggu depan
- 3 eksperimen kecil beserta ukuran berhasilnya
- Rancangan 5 konten minggu depan berdasarkan temuan`,
  },
]
