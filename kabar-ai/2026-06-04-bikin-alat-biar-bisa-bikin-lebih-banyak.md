---
sumber_berkas: "2026-06-04-build-tools-to-build-more.md"
judul: "Bikin alat, biar bisa bikin lebih banyak"
judul_asli: "Build tools, to build more"
sumber: "Ben's Bites"
tautan: "https://www.bensbites.com/p/build-tools-to-build-more"
terbit: 2026-06-04
diterjemahkan: 2026-08-03
status: selesai
---

# Bikin alat, biar bisa bikin lebih banyak

Halo semuanya,

Manual agen saya jalan terus. Kayaknya saya akhirnya nemu mau kayak gimana rupa dan rasanya benda ini.

Selama prosesnya, benda sialan ini udah saya bangun dan bangun ulang entah berapa kali, dan itu justru bagian dari prosesnya. Saya ini pekerja keras yang malas (istilahnya Rick Rubin). Saya harus menghabiskan waktu di dalam kerjaannya, walau kerasa nggak ke mana-mana, sampai 'tiba-tiba' semuanya klik.

Di tengah proses itu, kamu bakal nemu diri sendiri berharap ada alat tertentu biar hidupmu lebih gampang. Itu alasan besar kenapa belajar agen dan cara nyetirnya berguna banget.

Kamu bisa bikin alat yang bikin kamu bisa bikin barang.

Semalam sebelum tidur saya nyalain satu alat kecil, buat ngasih komentar dan ngapus teks sambil saya lagi ngerjain sesuatu, terus saya salin jadi satu blok besar sebagai umpan balik ke agen.

## Berita utama

**[Codex dapat dua tambahan, Plugins dan Sites](https://openai.com/index/codex-for-every-role-tool-workflow/)**. Plugins itu kumpulan skill yang udah jadi, konektor ke aplikasi yang relevan (misalnya Figma buat desainer), plus instruksi yang disetel buat peran tertentu kayak analisis data dan desain produk. [Sites](https://x.com/_simonsmith/status/2062168863400235023) bikin pengguna bisa nyiptain situs atau aplikasi yang bisa dibagikan, lengkap sama basis data, penyimpanan berkas, variabel lingkungan, dan kontrol akses. Awalnya cuma buat pengguna bisnis dan enterprise.

Ada beberapa model terbuka baru yang dirilis belakangan.

**[Gemma 4 12B](https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemma-4-12b/)** multimodal, artinya dia nerima gambar dan audio sebagai masukan, dan performanya hampir setara varian 26B yang umurnya dua bulan.

**[Ideogram 4.0](https://ideogram.ai/blog/ideogram-4.0/)**, model 9,3B buat menghasilkan gambar. Dilatih pakai prompt JSON biar kamu bisa ngendaliin tata letak, warna, dan teks tiap elemen di gambarnya. Lihat juga [Reve 2.0](https://blog.reve.com/posts/the-layout-bet/) yang fokusnya di tata letak elemen, walau dia tertutup.

**[Miso One](https://x.com/AodenTeoMT/status/2062204362102100295)**, model text-to-speech 8B yang ngeklaim suara ekspresif dengan latensi 110ms.

Terus, persis kayak Composer punya Cursor, makin banyak perusahaan nyobain nyetel model open-weights besar buat kerjaan di bidang mereka sendiri. Yang terbaru, **[Harvey](https://x.com/harvey/status/2062218656420167785)** bikin agen Kimi 2.6 ngalahin Opus 4.7 di benchmark hukum mereka dengan biaya sekitar 11 kali lebih murah.

**[Microsoft Scout](https://www.microsoft.com/en-us/microsoft-365/blog/2026/06/02/introducing-microsoft-scout-your-always-on-personal-agent/)** itu agen Microsoft 365 yang nyala terus, dibangun di atas OpenClaw. Ingat ya, openclaw itu sumber terbuka. Pendekatannya beda dari yang Google lakuin sama Gemini Spark.

**[Ramp Stack](https://ramp.com/stack)**, asisten akuntansi yang bantuin kerjaan tutup buku akhir bulan. Rekonsiliasi akun, nyiapin jadwal dan akrual, dan lainnya, dengan sumber yang bisa diperiksa. Mereka juga nerbitin tulisan blog yang enak dibaca soal [usaha mereka mem-benchmark Stack](https://builders.ramp.com/post/stack-benchmarking) melawan model frontier lain.

## Feed saya

- [Bloom](https://www.ycombinator.com/launches/Qd6-bloom-the-brand-layer-for-agents) ngubah aset merek, situs, dek, Figma, dan medsosmu jadi sistem yang bisa dipanggil agen lewat API atau MCP buat bikin aset yang sesuai merek.
- Windsurf sekarang jadi [Devin Desktop](https://x.com/cognition/status/2061889596703551926). Dia ngatur armada agen lokal dan awan langsung dari editornya. Nous juga ngerilis aplikasi desktop buat agen CLI mereka, [Hermes](https://hermes-agent.nousresearch.com/desktop).
- [Hallmark v1.1](https://x.com/nutlope/status/2062226108154618268), skill desain sumber terbuka buat agen coding.
- 40 persen PR internal Cursor sekarang datang dari agen awan. Detailnya ada di tulisan mereka soal [pelajaran dari membangun agen awan](https://cursor.com/blog/cloud-agent-lessons).
- [Factory Router](https://factory.ai/news/factory-router) ngarahin tiap sesi agen ke model yang pas dan menjaga performa mendekati frontier dengan biaya 20 sampai 25 persen lebih rendah, menurut benchmark mereka.
- Frontier berikutnya buat [AI visual itu kode](https://www.a16z.news/p/the-next-frontier-of-visual-ai-is).
- [ViBench](https://x.com/amasad/status/2062226152790675805), benchmark dari Replit yang tugasnya fokus ke bikin aplikasi dari hulu ke hilir. Opus 4.8 ngalahin GPT-5.5 dari sisi harga dibanding performa buat vibe coding.
- [Skills for macOS](https://github.com/robzilla1738/skillz-macos), aplikasi buat menjelajah dan menyunting skill lokal, konfigurasi MCP, dan plugin.
- [Ollie](https://x.com/blennon_/status/2061868938443550842), asisten AI buat orang tua ngatur pekerjaan rumah biar punya waktu lebih buat keluarga.
- [Television](https://x.com/telepathinc/status/2061900965251604956), ruang kerja visual buat agen pribadi. Rasanya kayak papan kanban ala Notion, bedanya tiap ubin nempel ke satu agen.
- [Building software is learning](https://registerspill.thorstenball.com/p/building-software-is-learning). Prosesnya berulang dan bakal nabrak pertanyaan serta hambatan, dan kamu justru mesti pengen itu terjadi secepat mungkin.
- Taksonomi fungsional buat [world model](https://x.com/drfeifei/status/2062247238143996275).
- Kumpulan [trik agentic engineering](https://x.com/mvanhorn/article/2061877533885473181) buat Juni 2026.
- [Modern Engineering Values](https://cpojer.net/posts/modern-engineering-values), alur kerja dan nilai rekayasa yang disusun setelah merilis beberapa proyek yang sebagian besar atau sepenuhnya ditulis AI.
- Dua SDK yang saya temui. [Email SDK](https://x.com/leodev/status/2061417039949099205), API terpadu buat ngirim email yang jalan di banyak penyedia. Terus [storagesdk](https://x.com/computesdk/status/2061846079797100927), penyimpanan objek dengan snapshot dan fork.

---

*Terjemahan internal, bukan untuk diterbitkan ulang. Naskah asli: [Build tools, to build more](https://www.bensbites.com/p/build-tools-to-build-more), Ben's Bites, 4 Juni 2026. Blok sponsor, ajakan berlangganan, dan bagian penutup tidak ikut diterjemahkan. Dua butir bertanda sponsor (Plaid di berita utama, Smallest AI di feed) juga dilewati.*
