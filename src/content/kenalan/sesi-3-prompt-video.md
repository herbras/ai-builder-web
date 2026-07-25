---
sesi: 3
title: "Bikin Video — Gambar Kamu Sekarang Bisa Gerak"
summary: "Setelah nyaman sama gambar, gerakin. Trik utamanya: bikin gambar bagus dulu, baru kasih gerakan. Lebih konsisten dari nulis prompt video dari nol."
durasi: "60 menit"
---

Tools video AI rilis baru tiap minggu. Higgsfield kemarin update lagi, Veo upgrade, Kling kasih fitur baru. Headline ganti, kualitas naik, harga turun.

![Kamu sutradaranya, AI yang merekam adegannya.](/lessons/kenalan/sesi-3-prompt-video.svg)


Yang gak banyak berubah: **cara mikirnya**. Pola yang aku pake setahun lalu masih jalan sekarang. Cuma tools-nya yang ganti.

Sesi ini buat kasih kamu pola itu. Biar skill kamu gak ketinggalan walau tools-nya tahun depan udah beda.

---

## 4 Komponen Tambahan dari Sesi 2

Lima komponen prompt gambar dari sesi sebelumnya tetep dipake (subject, style, komposisi, mood, teknis). Ditambah 4 hal khusus video:

| Komponen Baru | Isi | Contoh |
|:---|:---|:---|
| **Gerakan kamera** | Diem? Geser? Zoom? Dolly? | "Zoom in pelan ke wajah" |
| **Durasi** | 5 detik? 10 detik? | "5 detik" |
| **Transisi** | Cut keras? Fade? | "Cut keras di akhir" |
| **Suara** | Hujan? Musik? Voiceover? | "Suara air hujan ringan" |

Banyak tools video belum support audio yang bagus. Tetep sebutin di prompt. Tools baru biasanya udah kasih fitur ini.

---

## Trik Utama: Mulai dari Gambar

Ada 2 cara bikin video AI:

| Text-to-Video | Image-to-Video |
|:---|:---|
| Nulis prompt dari nol, AI generate video langsung | Bikin gambar dulu, baru kasih ke AI gerakannya |
| Karakter sering berubah wajah antar-frame | Karakter stay konsisten |
| Warna sering drift | Warna stay |
| Vibe sering meleset | Vibe stay |

Cara kedua hampir selalu menang.

Frame ulang: kayak shooting beneran. Fotografer udah setting lighting sama framing dulu. Baru kameraman dikasih instruksi spesifik: *"Zoom in pelan ke wajah. Dia kedip sekali. Lalu senyum."*

Bukan: *"Tolong syuting wanita tersenyum"*. Yang kedua jadi tafsir bebas, vibe-nya gak terkontrol.

---

## Tools Video yang Ada Sekarang

| Tool | Karakter | Kapan Pake |
|:---|:---|:---|
| **Higgsfield** | Banyak preset gerakan (camera shake, dolly, crash zoom). Gampang dipake | Default rekomendasi pemula |
| **Veo (Google)** | Kualitas tinggi, lebih sinematik | Kalo butuh feel "film" |
| **Kling** | Karakter konsisten antar klip | Kalo butuh tokoh sama muncul di banyak klip |
| **Sora (OpenAI)** | Kualitas paling tinggi | Akses masih terbatas |

Mulai dari **Higgsfield**. Curva belajarnya paling pendek, preset-nya banyak, output predictable. Tools lain coba kalo udah nyaman.

---

## Gerakan Pelan vs Gerakan Kuat

Setiap tools nawarin pilihan ini. Trade-off-nya jelas:

|  | Gerakan Pelan | Gerakan Kuat |
|:---|:---|:---|
| **Cocok buat** | Foto bergerak halus, produk shot, background loop | Aksi, perubahan ekspresi, perubahan scene |
| **Risiko** | Kadang terlalu kalem | Karakter bisa berubah wajah |
| **Pilih kalo** | Mau "foto yang bergerak" | Mau "scene mini film" |

Buat pemula: mulai dari gerakan pelan. Lebih predictable. Gerakan kuat masuk kalo kamu udah punya feeling.

---

## Latihan: 3 Versi Gerakan dari 1 Gambar

Ambil 1 gambar dari sesi 2 (infografis, foto, atau visual apapun). Bikin 3 versi video pendek dari gambar yang sama:

### Versi 1: Subject Diem, Latar Bergerak

Gambar yang sedikit hidup. Kayak GIF cinema.

Contoh prompt: *"Subtle motion: daun di latar belakang goyang pelan, asap kopi naik tipis dari cangkir."*

### Versi 2: Kamera yang Gerak

Subject diem, kamera-nya yang gerak.

Contoh prompt: *"Kamera pan dari kiri ke kanan selama 5 detik, subject statis."* Atau: *"Slow dolly in ke arah subject."*

### Versi 3: Subject yang Gerak

Yang ada di gambar yang bergerak.

Contoh prompt: *"Subject kedip sekali, lalu senyum tipis. Durasi 5 detik."*

Setelah jalanin 3 versi, tanya diri sendiri: buat konten yang biasa kamu bikin, mana yang paling cocok? Jawabannya jarang satu. Tergantung niat.

---

## Gabungin Klip Pendek Jadi Video Panjang

AI video kasih max 5-10 detik per klip. Kalo kamu butuh 30 detik atau 1 menit, gabungin beberapa klip pendek.

Workflow simpel:

1. Bikin 3-6 klip 5 detik di Higgsfield (atau tools lain)
2. Download semua
3. Gabungin di **CapCut** (gratis, ada di HP). Atau editor video apapun yang kamu udah biasa
4. Tambah musik, voiceover, atau text overlay

Editing video bukan bagian sesi ini. Kamu udah punya cara sendiri biasanya. Yang kamu pelajarin di sini: bikin bahan baku klipnya.

---

## Yang Worth Diapal

### Mulai dari Klip 5 Detik

Jangan langsung target klip panjang. Bikin 5 detik dulu. Liat hasilnya. Iterasi sampe nyangkut. Setelah bagus, baru klip kedua. Mulai dari yang kecil. Lebih cepet belajar, lebih hemat token.

### Konsistensi Karakter di Banyak Klip

Kalo kamu mau orang yang sama muncul di banyak klip, pake **gambar yang sama** sebagai starting point setiap klip. Jangan generate ulang dari nol. Wajahnya pasti berubah karena AI gak ada memory antar-generation.

### Aspect Ratio Tentuin di Awal

| Ratio | Buat |
|:---|:---|
| **9:16** vertikal | Instagram Reels, TikTok, YouTube Shorts |
| **1:1** persegi | Feed Instagram |
| **16:9** mendatar | YouTube, presentasi, desktop |

Tentuin di awal sebelum generate. Biar gak crop ulang belakangan.

### Audio Tambahin Belakangan

Kebanyakan AI video belum kasih audio yang bagus. Generate visual dulu. Tambah musik atau voiceover di CapCut atau editor lain. Sumber musik gratis: YouTube Audio Library, Pixabay Music.

---

## PR Sesi 3

Bikin 1 video pendek (10-20 detik) tentang hal yang kamu suka eksplor. Apapun:

- Resep nenek yang udah hilang
- Kebun belakang rumah
- Tempat traveling impian
- Hari-hari pas anak masih kecil
- Skincare routine pagi

Yang penting **personal**. Bukan brief klien, bukan tugas formal.

Iterasi 5 kali. Sama kayak sesi 2: tujuannya ngerasain prosesnya, bukan dapet video sempurna.

Bawa hasilnya ke sesi 4. Kalo video kamu udah berasa "punya kamu", bukan template kreator lain, kamu udah lulus sesi ini.

---

## TL;DR

- 4 komponen tambahan: gerakan kamera, durasi, transisi, suara.
- **Image-to-video > text-to-video.** Hampir selalu menang.
- Mulai dari Higgsfield. Curva belajarnya paling pendek.
- Gerakan pelan default buat pemula. Gerakan kuat butuh feeling.
- Stitching klip pendek di CapCut buat video > 10 detik.

---

_Ide yang dulu cuma bisa diceritain ke teman, sekarang bisa diliatin. Itu pergeseran yang berarti._
