---
sumber_berkas: "2026-05-26-is-saas-dead.md"
judul: "SaaS udah mati?"
judul_asli: "Is SaaS dead?"
sumber: "Ben's Bites"
tautan: "https://www.bensbites.com/p/is-saas-dead"
terbit: 2026-05-26
diterjemahkan: 2026-08-03
status: selesai
---

# SaaS udah mati?

Halo semuanya,

Inggris lagi gelombang panas, dan otak saya nggak jalan lurus. Dan mampir ke podcast Lenny buat ngobrolin agen, otomasi, dan SaaSpocalypse, dan itu [layak ditonton](https://www.youtube.com/watch?v=4D3hDmGhFhA).

Saya setuju sama hampir semuanya. Cuma satu hal yang nggak bisa saya lepas, yaitu argumen optimis buat SaaS. Menurut saya SaaS lagi susah…

Bukan karena kamu bisa bikin versimu sendiri berbekal rencana, kesabaran, dan prompt.

Di tool SaaS, kamu bayar bulanan buat sekumpulan fitur plus kestabilan. Masalahnya, tool itu mesti terus tumbuh. Mereka nambah fitur baru, ngubah antarmuka, dan ngelakuin macam-macam hal yang mungkin nggak kamu butuhin, malah sering kamu benci.

Tool-nya dibikin buat orang banyak, padahal mungkin kamu cuma pengen secuil. Tool bisa tumbuh ninggalin kamu, ninggalin alasan kamu beli dia sejak awal.

Jadi kalau saya cuma butuh secuil, saya bakal nyari potongan-potongan yang bisa saya rangkai sendiri. Penyunting dokumen dari sini, agen dari sana, dan seterusnya.

Menurut saya perusahaan SaaS yang sanggup membongkar balok-balok penyusunnya terus jualan itu sebagai potongan yang bisa dirakit pengguna, di samping tetap jualan paket lengkapnya, bisa jadi taruhan yang menarik banget.

WorkOS ngelakuin ini dengan bagus. Tagline mereka di hasil Google harfiahnya begini, "*WorkOS* adalah sekumpulan balok penyusun buat cepat nambahin fitur enterprise ke aplikasimu".

Stripe juga begitu.

Di zaman software yang bisa dikustom dan tool yang dipakai bareng agen, saya nggak kebayang bayar buat tool yang rasa dan fiturnya nggak bisa saya ubah.

Itu alasan saya mikir perusahaan yang mendahulukan API, CLI, dan SDK lagi ada di posisi yang menarik banget.

## Berita utama

**[Appshots di Codex](https://x.com/OpenAIDevs/status/2057530207976989179)** nempelin jendela Mac yang lagi aktif ke thread Codex, berupa tangkapan layar plus teks yang tersedia, termasuk konteks di luar yang kelihatan. [Goal mode](https://developers.openai.com/codex/prompting#goal-mode) di Codex juga udah lulus dari tahap eksperimen. Dia bantu Codex ngejalanin alur kerja bertahap dengan satu hasil akhir sebagai patokan, sambil sesekali balik ngecek dan membandingkan kerjaannya sama tujuan itu. Ada juga [pembaruan lain](https://help.openai.com/en/articles/11391654-chatgpt-business-release-notes#:~:text=16%20hours%20ago-,May%2021%2C%202026,-Codex%20updates%3A%20richer) kayak berbagi plugin dan makai Mac waktu dia lagi terkunci.

**[MCP dapat peningkatan besar](https://blog.modelcontextprotocol.io/posts/2026-07-28-release-candidate/)**, yang difinalkan 28 Juli. Menjalankan server MCP secara andal dalam skala besar mestinya jadi jauh lebih gampang. Pembaruannya juga nambahin dukungan bawaan buat antarmuka ala aplikasi, tugas berjangka panjang, aturan login dan keamanan yang lebih kuat, definisi tool yang lebih bagus, plus proses yang lebih jelas buat mengubah protokolnya dari waktu ke waktu.

**[Perplexity membuka kode Bumblebee](https://www.perplexity.ai/hub/blog/perplexity-is-open-sourcing-bumblebee)**, pemindai keamanan buat mesin developer. Dia meriksa paket berisiko, ekstensi peramban dan editor, plus konfigurasi agen AI, tanpa menjalankan satu pun tool yang lagi dia periksa. Jadi dia bisa nandain risiko rantai pasok tanpa nggak sengaja memicu kode berisiko yang sama.

## Feed saya

- [Cloudsail](https://github.com/nkzw-tech/cloudsail), Cloudflare Sandboxes yang segar buat agen coding, lengkap sama akses shell, Codex, dan GitHub.
- [WorkOS merilis auth.md](https://workos.com/blog/agent-registration-with-auth-md), protokol terbuka biar agen bisa mendaftar ke layanan web atas nama penggunanya.
- [Building Pi With Pi](https://lucumr.pocoo.org/2026/5/24/pi-oss/), soal makai agen buat riset isu, merangkum PR, ngelacak konteks, dan kerja paralel.
- Satu [berkas AGENTS.md](https://github.com/zeke/agents.md) berisi setahun perbaikan kecil-kecilan soal perilaku agen.
- [release.bar](https://release.bar/), repo GitHub aktif yang lagi ramai, lengkap sama dashboard buat tiap repo dan pembuatnya. ([contohnya](https://release.bar/steipete)) Harusnya sih GitHub udah ngerilis ini dari dulu.
- [Hyper](https://hyperjs.ai/), framework API Bun yang kamu salin ke dalam basis kodemu, bukan dipasang sebagai dependensi.
- [Kakuna](https://x.com/swyx/status/2057876022553690327), pengerasan basis kode yang digerakkan checklist, plus [skill repo siap produksi](https://x.com/swyx/status/2057559570177007912) yang ngubah aplikasi hasil vibe coding yang rapuh jadi sesuatu yang bisa dirawat dan ramah agen.
- Skill internal Cursor, [/thermo-nuclear-code-quality-review](https://x.com/ericzakariasson/status/2057521364622553442), ngapus kerumitan, ngeblok berkas raksasa, dan nolak PR yang jalan tapi bikin basis kodenya makin berantakan.
- [Simpleplayer](https://simpleplayer.grizz.fyi/), pemutar video bawaan yang bersih dengan kontrol overlay kustom.
- [Menjalankan startup sendirian bareng agen AI](https://www.youtube.com/watch?v=IDqdVZwAwjw). OpenClaw sebagai Chief of Staff, Codex dan Devin sebagai bagian teknik, plus ngasih agen akses beneran ke email, kalender, dan GitHub.
- [zero2claude](https://x.com/IShmool/status/2057872918348976191), kursus gratis dari nol pengalaman terminal sampai bisa merilis pakai Claude Code.
- Cari alur kerja yang berulang di sesi dan ingatan terakhirmu, terus bikin cuma [skill terkecil yang berguna](https://x.com/reach_vb/status/2058538305872949490), atau subagen, atau otomasi.
- [Shades](https://x.com/mattyp/status/2057560837653688396), ekstensi Chrome yang nyembunyiin input sensitif waktu kamu lagi merekam atau berbagi layar.
- [Plannotator](https://plannotator.ai/) buat ngasih anotasi ke rencana agen sebelum dijalankan, terus ngulas hasilnya dalam bentuk diff utuh.
- [ChatGPT for PowerPoint](https://x.com/ryanbrewer/status/2057524413785063468) buat bikin slide, nanya lintas satu dek, dan nyunting langsung di dalam PowerPoint.

---

*Terjemahan internal, bukan untuk diterbitkan ulang. Naskah asli: [Is SaaS dead?](https://www.bensbites.com/p/is-saas-dead), Ben's Bites, 26 Mei 2026. Blok sponsor, ajakan berlangganan, dan bagian penutup tidak ikut diterjemahkan.*
