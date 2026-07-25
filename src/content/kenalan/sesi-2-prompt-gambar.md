---
sesi: 2
title: "Bikin Gambar — Dari di Kepala ke Layar"
summary: "Kamu gak perlu bisa nggambar. AI yang nggambar. Kamu yang ngarahin pake taste dan reference. 10 gaya infografis siap pakai untuk topik kamu sendiri."
durasi: "60 menit"
---

Dulu kalo aku butuh ilustrasi buat blog, cuma ada dua pilihan: bayar designer (mahal, lama), atau pake stock photo (generic, mirip semua orang).

![Kasih contoh referensi, AI lukis kanvasnya.](/lessons/kenalan/sesi-2-prompt-gambar.svg)


Sekarang ada pilihan ketiga. Aku generate sendiri di Nano Banana, 30 detik per gambar, ratusan iterasi sampe dapet yang punya rasa.

Yang berubah bukan skill nggambar aku. Yang berubah: **biaya produksi visual jadi hampir nol**. Yang masih mahal cuma satu, yaitu selera.

Sesi ini buat kasih kamu cara mikir yang sama.

---

## 5 Komponen Prompt Gambar

Setiap prompt gambar yang serius punya 5 komponen. Kalo salah satu hilang, AI tebak. Tebakan-nya kadang pas, sering meleset.

| Komponen | Isi | Contoh |
|:---|:---|:---|
| **Subject** | Apa yang ada di gambar | "Wanita 35 tahun lagi minum kopi" |
| **Style** | Foto? Ilustrasi? Lukisan? | "Foto editorial gaya majalah" |
| **Komposisi** | Close-up? Wide shot? Dari atas? | "Close-up, fokus di tangan dan cangkir" |
| **Mood** | Tenang? Drama? Hangat? | "Tenang, hangat, pagi" |
| **Teknis** | Aspect ratio, lighting, resolusi | "1:1 IG, natural light dari jendela kiri" |

Output kamu langsung naik kelas begitu kelima ini lengkap. Aku jarang nulis lima komponen ini dari nol. Biasanya copy template, ganti subject + mood doang.

---

## Senjata Andalan: Gambar Contoh

Cara tercepet dapet hasil yang kamu mau: **kasih AI gambar contoh**. Bilang: *"Aku mau kayak gini gayanya, tapi buat topik X."*

Tempat ngambil gambar contoh:

- **Pinterest**: paling kaya. Wajib install di HP. Bikin board per project.
- Screenshot dari Instagram, dari karya designer favorit
- Foto kamu sendiri
- Stock photo gratis (Unsplash, Pexels)

Pake gambar contoh bukan curang. Itu cara paling efisien transfer selera kamu ke AI. Nulis deskripsi panjang nyoba jelasin *"vibe Studio Ghibli pagi yang tenang"* jauh lebih lemah dari nempelin 1 screenshot Ghibli yang kamu suka.

Aku sering lakuin ini. Aku liat infografis Pinterest yang aku suka. Screenshot. Tarik ke chat. Minta AI **terjemahin gambar itu jadi prompt**. Dia kasih prompt detail. Aku paste prompt itu ke Nano Banana atau ChatGPT Image, modify subject sesuai topik aku.

Pola ini namanya **bengkel prompt**. Bagian berikutnya.

---

## Bengkel Prompt: Bikin Sekali, Pake Selamanya

Setup sekali di Claude. Dipake selamanya.

Bengkel prompt ini punya satu tugas doang. Kamu kasih gambar, dia kasih kamu prompt siap pakai.

### Cara Bikin

1. Buka Claude di [claude.ai](https://claude.ai)
2. Klik **"New Project"** di sebelah kiri
3. Kasih nama: *"Bengkel Prompt Gambar"*
4. Di kolom instruksi project, paste teks ini:

```
Tugas kamu: setiap kali aku kasih gambar, hasilkan JSON prompt
detail untuk generate gambar serupa di ChatGPT Image atau
Nano Banana.

Format JSON:
{
  "subject": "...",
  "style": "...",
  "composition": "...",
  "mood": "...",
  "lighting": "...",
  "color_palette": ["...", "...", "..."],
  "aspect_ratio": "...",
  "technical_notes": "..."
}

Setelah JSON, kasih 1 paragraf prompt natural English yang siap
di-paste ke ChatGPT Image atau Nano Banana.
```

Setiap kali kamu liat gambar yang kamu suka di Pinterest atau IG, tarik ke chat ini. Dapet prompt siap pakai. Paste ke generator.

Pattern ini paling worth diapal di sesi 2: setup 5 menit, kepake selamanya.

---

## 10 Gaya Infografis untuk Topik Kamu Sendiri

Bagian sesi yang paling bikin orang kaget. 10 gaya yang bisa kamu pake buat visualisasiin apapun: kerjaan, hobi, mimpi.

### 1. Anatomi dari [X]

Pecah satu hal jadi bagian-bagiannya. Callout dengan panah ke tiap bagian.

Contoh:

- *Marketer*: anatomi caption Instagram yang ngonversi
- *HR*: anatomi cover letter yang dipanggil interview
- *Educator*: anatomi rapat parent-teacher yang produktif

Prompt template:

```
Create an infographic in "anatomy of a great [X]" style. Clean
example of [X] in the center. Callouts with arrows pointing to
key components with short explanations. Editorial style, off-white
background, sans-serif typography. Aspect ratio 4:5.
```

### 2. Editorial Nature Magazine

Foto detail. Tulisan serif. Warna natural. Cocok buat traveling, kuliner, budaya, sejarah.

Penting: **jangan sebut nama brand majalah-nya** (National Geographic, dll). AI strict soal copyright. Sebut: *"editorial nature magazine style, serif typography, muted earth tones, documentary photography."*

### 3. Cetak Biru (Blueprint)

Sketsa teknis cyanotype. Garis putih di atas biru tua. Cocok buat produk, alat, atau konsep abstrak yang di-frame kayak mesin.

Yang menarik: gaya ini powerful buat topik non-teknis. *"Blueprint of a great morning routine."* atau *"Blueprint of a strong cold email."* Format yang familiar bikin konsep abstrak punya berat fisik.

### 4. Tabel Periodik dari [X]

Tabel periodik palsu buat kategori apapun. Kasih gambaran besar suatu bidang dalam 1 frame.

Contoh:

- Tabel periodik tipe-tipe customer
- Tabel periodik makanan Indonesia per pulau
- Tabel periodik tantangan parenting

### 5. Cutaway Diagram

Potong sesuatu jadi dua, tunjukin isinya. Cocok buat produk, makanan, rumah, kendaraan.

Contoh kuat: *"Cutaway diagram of croissant"*. Keren banget buat konten edukatif. Atau *"Cutaway of a typical Bali traditional house"* buat content traveling.

### 6. Recipe Style

Bahan di atas, instruksi di bawah, ilustrasi tangan-tangan. Format-nya familiar buat masakan, tapi bukan cuma masakan.

Pake buat reframe abstrak jadi konkret:

- *"Recipe of a great pitch"*
- *"Recipe of a productive morning"*
- *"Recipe of a strong personal brand"*

Bahan = elemen. Instruksi = langkah.

### 7. Whiteboard Explainer

Tulisan tangan di papan tulis. Cocok buat konsep ribet yang mau dijelasin santai. AI belum sempurna di handwriting, tapi udah cukup mirip untuk feel-nya.

### 8. Vitruvian Style

Pose Leonardo da Vinci dengan callout di sekeliling. Cocok buat peta skill atau profil ideal.

Contoh: *"Vitruvian marketer"*. Kepala = strategi, tangan = eksekusi, mata = data, telinga = ngerti customer.

### 9. Vintage Travel Poster

Gaya poster turis tahun 1950-an. Warna flat, tipografi tebal. Cocok buat tempat impian, atau **versi ideal dari diri kamu sendiri**.

Coba: *"Vintage travel poster: Visit UX Designer City 2031"* kalo target kamu jadi UX designer 5 tahun lagi. Mood board jadi kompas.

### 10. NYT-Style Data Chart

Grafik bersih ala koran premium. Cocok buat klaim yang butuh otoritas visual. Bukan presentasi internal. Yang dibikin buat dibaca orang luar.

---

## Latihan: 3 Versi Side-by-Side

Pilih 1 topik dari kerjaan atau hobi kamu. Bikin 3 versi gambar dari topik yang sama:

| Versi | Cara | Hasil Tipikal |
|:---|:---|:---|
| 1 | Prompt mentah ("bikin infografis tentang X") | Generic. Mirip output orang lain. |
| 2 | Pake 5 komponen lengkap | Naik kelas. Mulai punya arah. |
| 3 | Gambar contoh + bengkel prompt | Punya rasa kamu. Bisa dikenali sebagai punya kamu. |

Setelah praktek, tanya diri sendiri: yang mana yang paling kerasa "punya kamu"?

## PR Sesi 2

Pilih 3 dari 10 gaya di atas. Bikin tentang topik karir atau hobi kamu sendiri.

Tiap gambar, **iterasi 5 kali**. Setiap putaran catet:

- Apa yang berubah dari yang sebelumnya?
- Kenapa kamu suka atau gak suka?
- Apa yang kamu minta di putaran berikutnya?

Tujuan PR bukan dapet gambar bagus di putaran ke-5. Tujuan-nya: ngerasain prosesnya. Itu yang kepake selamanya.

---

## TL;DR

- 5 komponen prompt gambar: Subject, Style, Komposisi, Mood, Teknis.
- Gambar contoh > deskripsi panjang. Pinterest = sumber utama.
- Bikin **bengkel prompt** di Claude. Setup sekali, kepake selamanya.
- 10 gaya infografis siap dipake buat topik apapun.
- Selera kamu lebih mahal dari skill teknis. Itu yang AI gak bisa copy.

---

_AI bikin teknik nggambar jadi murah. Yang masih mahal: selera. Itu yang jadi pembeda kamu sama orang lain._
