---
description: Terjemahkan edisi Ben's Bites yang belum digarap ke Bahasa Indonesia
---

Terjemahkan edisi Ben's Bites yang belum digarap, dari `kabar-ai/_mentah/` ke `kabar-ai/`.

Argumen (opsional): jumlah edisi yang mau digarap. Tanpa argumen, kerjakan satu
edisi terbaru yang belum ada terjemahannya.

## Langkah

1. Jalankan `bun run kabar:tarik` dulu, siapa tahu ada edisi baru di feed.
2. Bandingkan isi `kabar-ai/_mentah/` dengan `kabar-ai/`. Yang belum punya
   pasangan terjemahan itulah yang digarap, dari yang paling baru.
3. Muat skill `anti-slop-writing-id`. Ini wajib, bukan opsional. Aturan tulisnya
   ada di situ, jangan dikira-kira.
4. Terjemahkan. Aturan mainnya di bawah.
5. Jalankan `bun run kabar:periksa`. Temuan berat harus nol sebelum selesai.

## Aturan tulis

**Tier: semi-formal condong informal.** Ben's Bites itu newsletter santai yang
bukanya "Hey folks,". Terjemahannya harus kedengeran kayak orang Indonesia yang
paham AI lagi cerita ke temannya, bukan kayak siaran pers. Pakai "kamu" dan
"saya" (bukan "Anda"). Kontraksi wajar: nggak, udah, bikin, aja, banget.
Samakan rasanya dengan artikel di `src/content/articles/`.

**Nol dash.** Nggak ada em dash, nggak ada en dash. Naskah Inggrisnya penuh
`-` sebagai pemisah klausa ("Vision - if you want to..."). Jangan ditiru. Pecah
jadi kalimat atau susun ulang.

**Awasi titik dua.** Wajar sekitar satu per 300 kata prosa. Kalau tiap beberapa
kalimat ada titik dua, ganti mayoritasnya dengan titik.

**Jangan terjemahkan kata per kata.** Yang dikejar makna dan nada, bukan
kesejajaran kalimat. "That's it tbh" jadi "Segitu aja sih sebenernya", bukan
"Itu saja sejujurnya". Kalau satu kalimat Inggris lebih enak jadi dua kalimat
Indonesia, pecah.

**Yang tidak diterjemahkan:** blok sponsor, "Subscribe now", bagian "Afters",
tautan media sosial Ben, dan ajakan berlangganan di kaki. Itu iklan dan
boilerplate, nggak ada gunanya buat arsip baca sendiri. Sebutkan di catatan kaki
bahwa bagian itu dilewati.

**Yang wajib utuh:** semua tautan, nama model, nama perusahaan, angka, harga,
dan tanggal. Ini kabar teknologi. Satu angka meleset bikin arsipnya nggak bisa
dipercaya. Istilah teknis yang sudah lazim dipakai orang Indonesia biarkan
bahasa Inggris (context window, token, benchmark, prompt, agent, router).

**Judul:** terjemahkan jadi judul Indonesia yang natural, jangan harfiah.
Simpan judul aslinya di frontmatter.

## Bentuk berkas

Nama: `kabar-ai/<tanggal>-<slug-judul-indonesia>.md`

```
---
judul: "Judul Indonesia"
judul_asli: "Judul asli"
sumber: "Ben's Bites"
tautan: "https://www.bensbites.com/p/..."
terbit: YYYY-MM-DD
diterjemahkan: YYYY-MM-DD
status: selesai
---

# Judul Indonesia

(isi)

---

*Terjemahan internal, bukan untuk diterbitkan ulang. Naskah asli: [judul](tautan),
Ben's Bites, <tanggal>. Blok sponsor, ajakan berlangganan, dan bagian penutup
tidak ikut diterjemahkan.*
```

Setelah selesai, ubah `status:` di berkas mentahnya jadi `sudah-diterjemahkan`.

Frontmatter divalidasi skema collection `kabar` di `src/content/config.ts`.
Kolom yang salah atau hilang bikin `bun run build` gagal, jadi kalau build-nya
error setelah kamu nambah edisi, cek frontmatter-nya duluan.

Pertahankan `# Judul` di badan teks. Di situs heading itu disembunyikan CSS
karena judulnya sudah dirender header halaman, tapi di Obsidian dia yang bikin
catatannya punya judul yang enak dibaca.

Cek hasilnya di `/kabar` (jalankan `bun run dev`, auth di-bypass otomatis waktu
dev).

## Kenapa internal

Ben's Bites punya Ben Tossell dan berhak cipta. Terjemahan penuh itu karya
turunan. Arsip ini buat dibaca sendiri, jangan diterbitkan ulang atau dijadikan
konten situs tanpa izin dia. Kalau suatu saat mau dipublikasikan, bentuknya harus
berubah dulu jadi ringkasan bertautan balik, bukan terjemahan utuh.
