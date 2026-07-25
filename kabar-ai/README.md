# Kabar AI

Arsip Ben's Bites yang diterjemahkan ke Bahasa Indonesia. Buat dibaca sendiri.

Bisa dibaca di dua tempat, dari satu berkas yang sama:

1. **Di Obsidian.** Folder ini bagian dari vault, isinya markdown polos.
2. **Di situs, `/kabar`.** Collection `kabar` di `src/content/config.ts` menunjuk
   ke folder ini lewat loader `glob` Astro 5, jadi berkasnya tidak perlu disalin
   atau dipindah.

Berkasnya tetap di akar repo, bukan di `src/content/`, supaya jalur Obsidian
tetap wajar dibaca manusia. Frontmatter-nya divalidasi skema, jadi kalau ada
kolom yang salah atau hilang, build-nya gagal, bukan diam-diam bikin halaman rusak.

## Halaman

- `/kabar` daftar edisi, dikelompokkan per bulan, edisi terbaru diangkat ke atas.
- `/kabar/<slug>` halaman baca. Tanggal di depan nama berkas dipotong dari URL.

Dua-duanya SSR (`prerender = false`) dan masuk daftar `PROTECTED` di
`src/middleware.ts`, plus dipasangi `noindex`. Bukan karena rahasia, tapi karena
isinya karya berhak cipta orang lain (lihat bagian bawah).

## Alur

```
bun run kabar:tarik      # tarik feed, tulis mentahan ke _mentah/
/kabar-terjemah          # terjemahkan (di Claude Code, pakai skill anti-slop)
bun run kabar:periksa    # cek hasil terhadap checklist anti-slop
```

`kabar:tarik` idempoten. Edisi yang berkasnya sudah ada dilewati, jadi aman
dijalankan berkala. Pakai `--semua` kalau mau menulis ulang semuanya.

## Isi folder

- `_mentah/` naskah Inggris hasil ekstraksi RSS, sudah bersih dari widget
  langganan Substack. Jangan disunting, ini bahan mentah yang bisa ditarik ulang.
- `*.md` di akar folder, hasil terjemahan.

## Kenapa terjemahannya tidak otomatis

`kabar:tarik` sengaja tidak memanggil LLM apa pun. Menarik dan membersihkan feed
itu kerja mekanis yang hasilnya bisa diulang persis. Menerjemahkan tidak.
Terjemahan mesin yang dilepas tanpa dibaca menghasilkan Bahasa Indonesia yang
gramatikal tapi kaku, persis yang mau dihindari skill `anti-slop-writing-id`.
Jadi pipanya berhenti di bahan mentah, dan penerjemahannya lewat Claude Code
dengan skill itu termuat.

`kabar:periksa` menangkap yang bisa diukur mesin: dash, kosakata terlarang,
kepadatan titik dua, deretan kalimat sepanjang itu-itu saja, variasi panjang
kalimat, dan partikel wacana. Yang tidak bisa dia nilai: akurasi terjemahan dan
apakah tulisannya enak dibaca. Itu tetap butuh dibaca sendiri.

## Hak cipta

Ben's Bites ditulis Ben Tossell dan berhak cipta. Terjemahan penuh di sini
karya turunan, statusnya arsip pribadi. Jangan diterbitkan ulang, jangan
dijadikan konten situs, jangan disebar. Kalau nanti mau dipakai publik, ubah
dulu jadi ringkasan yang menaut balik ke aslinya, atau minta izin ke Ben.
