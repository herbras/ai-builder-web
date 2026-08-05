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

Sehari-hari ini jalan sendiri. `.github/workflows/kabar-cron.yml` jalan tiap
08:00 WIB, menarik feed, menerjemahkan, meng-commit langsung ke `main`, lalu
memanggil `deploy.yml` biar situsnya ikut naik. Tidak ada PR yang menunggu
disetujui, karena versi yang pakai PR terbukti nyangkut sepuluh hari dan
bikin `/kabar` mentok di satu edisi lama.

Tiap run menggarap edisi yang baru ditarik **plus dua dari tunggakan**. Angka
kedua itu yang bikin kegagalan sementara sembuh sendiri: kalau kuota model
habis hari ini, bahan mentahnya tetap masuk, dan run besok mengambilnya lagi
sebagai tunggakan. Tanpa itu, edisi yang gagal sekali tidak akan pernah
disentuh lagi karena besoknya dia bukan "edisi baru".

Manual, kalau mau menggarap sendiri:

```
bun run kabar:tarik      # tarik feed, tulis mentahan ke _mentah/
bun run kabar:terjemah   # terjemahkan lewat OpenCode Go (butuh OPENCODE_API_KEY)
/kabar-terjemah          # atau terjemahkan di Claude Code, pakai skill anti-slop
bun run kabar:periksa    # cek hasil terhadap checklist anti-slop
```

`kabar:tarik` idempoten. Edisi yang berkasnya sudah ada dilewati, jadi aman
dijalankan berkala. Pakai `--semua` kalau mau menulis ulang semuanya.

`kabar:terjemah` juga idempoten, kuncinya `sumber_berkas` di frontmatter hasil.
Pakai `--batas N` buat membatasi berapa edisi yang digarap sekali jalan.

## Isi folder

- `_mentah/` naskah Inggris hasil ekstraksi RSS, sudah bersih dari widget
  langganan Substack. Jangan disunting, ini bahan mentah yang bisa ditarik ulang.
- `*.md` di akar folder, hasil terjemahan.

## Kenapa menarik dan menerjemahkan itu dua langkah terpisah

`kabar:tarik` sengaja tidak memanggil LLM apa pun. Menarik dan membersihkan feed
itu kerja mekanis yang hasilnya bisa diulang persis. Menerjemahkan tidak. Karena
itu keduanya dipisah: bahan mentah bisa selalu ditarik ulang dan tidak pernah
bergantung pada kuota atau ketersediaan model.

Pemisahan itu juga yang bikin pipanya tahan banting. Waktu langkah terjemahan
gagal, yang hilang cuma terjemahannya, bukan naskahnya.

## Yang menjaga mutunya

Terjemahan mesin yang dilepas tanpa dijaga menghasilkan Bahasa Indonesia yang
gramatikal tapi kaku, persis yang mau dihindari skill `anti-slop-writing-id`.
Karena sekarang hasilnya tayang tanpa ada orang yang menyetujui dulu, ada tiga
lapis yang berdiri di depannya:

1. `terjemah-kabar.mjs` memeriksa hasilnya sendiri, punya dua putaran perbaikan
   dengan temuannya disebutkan spesifik, dan **menolak menulis berkas** yang
   masih melanggar. Berkas yang jelek tidak pernah sampai ke disk.
2. Job `build` di `deploy.yml` menjalankan `kabar:periksa` lagi atas seluruh
   folder sebelum apa pun tayang.
3. Skema collection `kabar` di `src/content/config.ts` bikin build gagal kalau
   frontmatter-nya salah.

`kabar:periksa` menangkap yang bisa diukur mesin: dash, kosakata terlarang,
kepadatan titik dua, deretan kalimat sepanjang itu-itu saja, variasi panjang
kalimat, dan partikel wacana. Yang tidak bisa dia nilai: akurasi terjemahan dan
apakah tulisannya enak dibaca. Untuk itu tidak ada gantinya selain dibaca
sendiri, dan sekarang itu terjadi setelah tayang, bukan sebelum.

## Hak cipta

Dulu tiap edisi masuk lewat PR yang harus dibuka orang, alasannya hak cipta.
Itu diganti jadi publikasi otomatis karena "tayang" di sini artinya sempit:
halamannya `noindex`, masuk daftar `PROTECTED` di `src/middleware.ts`, dan cuma
bisa dibuka setelah login. Jadi yang dilewati bukan langkah "jangan disebar",
melainkan langkah "tunggu sampai ada yang sempat klik merge". Larangan di bawah
ini tidak berubah sedikit pun.

Ben's Bites ditulis Ben Tossell dan berhak cipta. Terjemahan penuh di sini
karya turunan, statusnya arsip pribadi. Jangan diterbitkan ulang, jangan
dijadikan konten situs, jangan disebar. Kalau nanti mau dipakai publik, ubah
dulu jadi ringkasan yang menaut balik ke aslinya, atau minta izin ke Ben.
