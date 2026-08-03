---
sumber_berkas: "2026-05-21-google-s-take-on-openclaw.md"
judul: "Jawaban Google buat openclaw"
judul_asli: "Google's take on openclaw"
sumber: "Ben's Bites"
tautan: "https://www.bensbites.com/p/googles-take-on-openclaw"
terbit: 2026-05-21
diterjemahkan: 2026-08-03
status: selesai
---

# Jawaban Google buat openclaw

Halo semuanya,

Dana pertama saya sekarang di 5x! Ada firma cukup ternama yang nggak ikut masuk ke dana terbaru saya karena mereka lagi menilai apakah saya bisa ngasih pengembalian 5x… kayaknya sih iya. Dana kedua juga di sekitar 3x dengan IRR 55 persen. Buat dana ketiga saya mulai galang dana lagi, nyari para operator, minimal $100 ribu. Empat cek udah cair sejauh ini. Saya berinvestasi di developer tools dan infrastruktur, pada praktiknya apa pun yang buat dunia yang mendahulukan agen. Kalau kamu atau kenalanmu tertarik, kabarin saya ya.

Acara I/O Google hari Selasa ketutupan berita [Andrej Karpathy gabung ke tim pra-pelatihan Anthropic](https://x.com/karpathy/status/2056753169888334312) di bawah Nick Joseph, buat membangun dan memimpin kelompok baru yang fokus makai Claude buat mempercepat riset pra-pelatihan. Claude dipakai buat bantu melatih model Claude.

Dan sekarang mereka punya komputasinya… Berkas IPO SpaceX mengungkap Anthropic bakal bayar $1,25 miliar per bulan buat komputasi.

Pas banget waktu Anthropic memproyeksikan pendapatan $10,9 miliar buat kuartal Juni sekaligus laba operasi pertama mereka. Itu bisa aja bikin valuasi mereka lebih tinggi dari OpenAI. Sementara OpenAI sendiri dikabarkan berpotensi ngajuin IPO sebentar lagi, kata beberapa sumber malah besok, walau belum ada yang resmi.

## Berita utama

Google I/O nggak terlalu menarik, sebenernya.

Mereka punya keluarga model baru yang membidik masukan apa pun jadi keluaran apa pun. **[Gemini Omni Flash](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-omni/)**, model pertama di keluarga itu, menghasilkan dan menyunting video. Beda teknis antara Omni dan Veo mirip beda antara Imagen dan Nano Banana.

Buat peningkatan model umum, mereka cuma ngerilis **[Gemini 3.5 Flash](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-5/)**, yang di atas kertas lebih bagus dari 3.1 Pro. Model ini cepat dan pintar, cuma udah nggak murah lagi. Batas pengetahuannya juga Januari 2025, jadi dia nggak tahu soal vibe coding dan yang datang setelahnya. 3.5 Pro nyusul bulan depan, tapi saya nggak berharap banyak.

**[Antigravity](https://blog.google/innovation-and-ai/technology/developers-tools/google-io-2026-developer-highlights/)** sekarang jadi kembaran Codex, Conductor, dan semua aplikasi agen coding AI lainnya. Bisa dipakai, cuma saya nggak nemu cara ngelewatin izin dengan cepat. Pemasangan IDE-nya juga mereka bikin opsional.

Jawaban mereka buat OpenClaw namanya **[Gemini Spark](https://blog.google/innovation-and-ai/products/gemini-app/next-evolution-gemini-app/)**, agen pribadi 24 jam yang jalan lintas Workspace. Cuma statusnya masih "segera hadir", jadi belum ketahuan sebagus apa.

OpenAI bilang salah satu modelnya **[memecahkan satu masalah matematika terkenal](https://openai.com/index/model-disproves-discrete-geometry-conjecture/)**, dan matematikawan dari luar udah meriksa buktinya. Mereka juga nambahin **[pemverifikasi gambar publik](https://openai.com/index/advancing-content-provenance/)** buat gambar yang dibikin lewat ChatGPT, API, dan Codex. Dia meriksa metadata C2PA plus SynthID punya Google. [Cobain di sini](https://openai.com/verify/).

**[Figma punya agen desain di dalam kanvasnya](https://www.figma.com/blog/the-figma-agent-is-here/)**. Dia bisa mulai dari satu layer desain, bikin beberapa arah sekaligus secara paralel, ngedit massal, makai design system kamu, dan kerja di berkas yang sama dengan timmu.

## Feed saya

- [Deferred Context Engine punya Factory](https://x.com/FactoryAI/status/2057178459911467162). Droid sekarang memuat tool lebih selektif biar ukuran konteksnya turun 40 persen.
- [Merah-perah Codex sampai maksimal](https://x.com/jxnlco/status/2057153744630890620).
- [Roughdraft](https://x.com/nbaschez/status/2057139892883464243), antarmuka lokal sumber terbuka buat ngasih komentar dan usulan perubahan di dokumen atau rencana markdown.
- [DiffsHub](https://x.com/pierrecomputer/status/2057174934674124941). Ganti *github* jadi *diffshub* di URL diff GitHub publik buat memvirtualkan dan meriksa diff raksasa dengan cepat.
- [Lapdog](https://x.com/astuyve/status/2056772052636319955) dari Datadog, penelusuran lokal buat penalaran dan panggilan tool di Codex, Claude Code, dan Pi.
- [Granola Briefs](https://x.com/meetgranola/status/2057100483219857868) nyisir email, web, dan catatan rapat sebelumnya sebelum kamu masuk rapat, terus ngasih tiga butir ringkasan.
- [Taste MCP](https://buildwithtaste.com/product/mcp). Gimana kalau preferensi desainmu bisa ikut kamu masuk ke Codex, Cursor, dan Claude Code?
- [OpenAI Guaranteed Capacity](https://openai.com/business/guaranteed-capacity/) bikin perusahaan bisa mesen komputasi OpenAI di muka buat 1 sampai 3 tahun, biar produk dan agen penting mereka nggak kena rem waktu permintaan melonjak.
- [Parallel Web Systems Index](https://x.com/p0/status/2056752047031279726) bikin penerbit bisa lihat agen mana yang membaca konten mereka, sekaligus dibayar. Mitra pertamanya ada The Atlantic, Fortune, Every, dan Packy.
- [Active Graph](https://x.com/yoheinakajima/status/2057099245430222926), framework sumber terbuka biar agen berjangka panjang inget apa yang udah terjadi, bereaksi ke kejadian baru, dan membandingkan beberapa jalannya agen.
- Bikin [computer use](https://x.com/ClaudeDevs/status/2056835339193561170) bisa diandalkan di produksi.
- Satu ekstensi VS Code pihak ketiga yang diracuni membobol perangkat karyawan GitHub, dan [sekitar 3.800 repo internal GitHub kesedot keluar](https://github.blog/security/investigating-unauthorized-access-to-githubs-internal-repositories/).
- [Cohere merilis Command A+](https://cohere.com/blog/command-a-plus), model enterprise sumber terbuka. Mendukung teks, gambar, dan pemakaian tool, dan jalan di dua H100 atau satu B200 dengan kuantisasi.

---

*Terjemahan internal, bukan untuk diterbitkan ulang. Naskah asli: [Google's take on openclaw](https://www.bensbites.com/p/googles-take-on-openclaw), Ben's Bites, 21 Mei 2026. Blok sponsor, ajakan berlangganan, dan bagian penutup tidak ikut diterjemahkan. Dua butir bertanda sponsor (Neimo MCP di berita utama, Handinger di feed) juga dilewati.*
