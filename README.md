# AI Builder bareng Ibrahim

Situs kelas, komunitas, dan resource AI Builder bareng Ibrahim. Tayang di <https://sharing.sarbeh.com>.

Isinya: daftar kelas dan harga, materi per sesi, tooling gratis, arsip Kabar AI, checkout lewat Founderplus, dan dashboard belajar untuk pembeli. Semua halaman berjalan sebagai satu Cloudflare Worker bernama `ai-builder-web`.

## Stack

- Astro 5 dengan `output: 'server'` dan adapter Cloudflare
- React untuk komponen interaktif, Tailwind CSS 4 untuk tampilan
- Bun untuk install, skrip, dan build
- Cloudflare Workers untuk hosting: KV untuk draf `aku.md`, Workers AI untuk pertanyaan lanjutan
- Founderplus Academy untuk login dan cek kepemilikan produk

## Menjalankan lokal

```sh
bun install
bun run dev      # http://localhost:4321
bun run build    # build produksi ke ./dist
bun run preview
```

`bun run build` menjalankan `scripts/pack-skills.sh` lebih dulu. Skrip itu mengubah skill di `src/content/kenalanSkills` menjadi `.md` dan `.zip` di `public/skill-packs`, lalu Astro membangun situs. Skrip ini butuh `python3` dan `zip`.

Untuk pengembangan tanpa login, salin `.env.example` menjadi `.env` lalu isi `PUBLIC_AUTH_DEV_BYPASS=true`. Hanya untuk lokal. Di production nilai itu tidak boleh ada, karena akan mematikan gerbang akses.

## Konfigurasi

Variabel lingkungan yang dibaca kode:

| Nama | Dipakai di | Keterangan |
| --- | --- | --- |
| `PUBLIC_API_BASE_URL` | `src/lib/auth.ts` | Alamat API Founderplus. Bawaannya `https://academy.founderplus.id/api/dev`. |
| `PUBLIC_AUTH_DEV_BYPASS` | `src/middleware.ts` | Isi `true` hanya di lokal untuk melewati login dan cek pembelian. |
| `OPENCODE_API_KEY` | `scripts/terjemah-kabar.mjs` | Kunci API untuk menerjemahkan Kabar AI. Tanpa ini, cron tetap menarik bahan mentah tetapi tidak menerjemahkan. |
| `OPENCODE_BASE_URL` | `scripts/terjemah-kabar.mjs` | Endpoint penyedia model yang kompatibel OpenAI. Bawaannya `https://opencode.ai/zen/go/v1`. |
| `KABAR_MODEL` | `scripts/terjemah-kabar.mjs` | Model utama Kabar AI. |
| `KABAR_MODEL_CADANGAN` | `scripts/terjemah-kabar.mjs` | Model cadangan kalau model utama gagal. |

Binding Worker ada di `wrangler.jsonc`:

- `ASSETS` untuk berkas statis di `dist/`
- `AKU_KV` untuk menyimpan draf `aku.md` per email
- `AI` untuk Workers AI, dipakai `/api/aku/followup`

Secret yang dipakai GitHub Actions:

- `CLOUDFLARE_API_TOKEN` untuk `wrangler deploy` di environment `production`
- `OPENCODE_API_KEY` untuk terjemahan Kabar AI

## Peta folder

- `src/pages` halaman dan endpoint `/api`
- `src/components` komponen Astro dan React, termasuk `interactive/` dan `lxp/`
- `src/layouts` kerangka halaman
- `src/lib` auth, data kabar, progres, mentoring, dan helper lain
- `src/middleware.ts` gerbang akses: semua rute yang dilindungi ada di daftar `PROTECTED`
- `src/content` isi koleksi: artikel, sesi, skill, kenalan, dan lainnya
- `kabar-ai` arsip Kabar AI, bahan mentah dan terjemahan. Lihat `kabar-ai/README.md`
- `public` aset statis: gambar sesi, ilustrasi pelajaran, hero, ikon
- `scripts` skrip build skill dan skrip Kabar AI
- `.github/workflows` alur deploy dan cron Kabar AI

## Rute

Halaman publik seperti `/`, `/buy`, `/tooling`, `/komunitas`, `/workshop`, dan `/kenalan` bisa dibuka siapa saja.

Halaman yang butuh login dan akses pembeli, atau email pemilik situs, ada di `PROTECTED` pada `src/middleware.ts`: `/dashboard`, `/profile`, `/week`, `/aku`, `/agent`, `/artikel`, `/skills`, `/setup`, `/sesi`, `/playbook`, `/mentoring`, dan `/kabar`.

Login memakai sesi Founderplus. Setelah login, pengunjung yang belum punya produk diarahkan ke `/buy`.

## Deploy

Production adalah Cloudflare Worker `ai-builder-web` di <https://sharing.sarbeh.com>. Alur utamanya lewat CI:

- push ke `main`, `workflow_dispatch`, dan panggilan dari cron Kabar AI menjalankan job build lalu deploy ke Cloudflare Workers
- pull request hanya menjalankan build, tanpa deploy

Runner:

- job build untuk pull request berjalan di `ubuntu-latest` milik GitHub, karena repo ini publik dan kode dari fork tidak boleh menyentuh runner self-hosted
- job untuk push ke `main`, `workflow_dispatch`, dan cron berjalan di self-hosted runner `jetorbit-ci`, termasuk deploy

Deploy manual dari laptop, misalnya untuk menguji sebelum push:

```sh
bun run deploy
```

Perintah itu menjalankan `scripts/pack-skills.sh`, `astro build`, lalu `wrangler deploy`. Butuh wrangler yang sudah login atau `CLOUDFLARE_API_TOKEN` di lingkungan lokal.

Setelah deploy, cache HTML di edge bisa menyajikan versi lama beberapa menit. Hard-refresh (`Cmd+Shift+R`) untuk memastikan perubahan sudah tayang. Catatan rilis per tanggal ada di `CHANGELOG.md`.

## Kabar AI

Cron harian pukul 08.00 WIB (`.github/workflows/kabar-cron.yml`) menarik feed Ben's Bites, menerjemahkan edisi baru dan tunggakan, commit langsung ke `main`, lalu memanggil `deploy.yml` supaya situs ikut naik. Aturan tulis dan cara manualnya ada di `kabar-ai/README.md`.

## Kontribusi

- Kerjakan satu tujuan di branch pendek dari `main`, lalu buka pull request.
- Workflow dari kontributor luar menunggu persetujuan pemilik repo sebelum jalan.
- Jangan pernah commit `.env`, `.dev.vars`, token, atau rahasia lain. Keduanya sudah ada di `.gitignore`.
- Untuk perubahan tampilan, cek halaman di lebar ponsel dan desktop sebelum minta review.
