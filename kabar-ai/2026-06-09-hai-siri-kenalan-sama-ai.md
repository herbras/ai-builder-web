---
sumber_berkas: "2026-06-09-hey-siri-meet-ai.md"
judul: "Hai Siri, kenalan sama AI"
judul_asli: "Hey Siri, meet AI"
sumber: "Ben's Bites"
tautan: "https://www.bensbites.com/p/hey-siri-meet-ai"
terbit: 2026-06-09
diterjemahkan: 2026-08-03
status: selesai
---

# Hai Siri, kenalan sama AI

Halo semuanya,

Belakangan X rame banget ngomongin loop. Ini topik yang lagi saya utak-atik juga. Tafsiran saya dari [yang Peter tulis](https://x.com/steipete/status/2063697162748260627) kira-kira begini.

Agen itu loop. Kamu kasih dia tugas, dia ngeliat tugas itu pakai konteks yang dia punya, makai tool buat ngumpulin konteks lain, terus ngasih keluaran waktu dia mikir tugasnya udah kelar.

Nah, meniru bagian-bagian itu ke dalam sistem yang lebih besar, biar agenmu bisa jalan lebih mandiri, lebih lama, dan di potongan kerjaan yang lebih berat, itu yang menurut saya dimaksud 'merancang loop'.

Jadi kamu pengen merancang tugas besar di depan, misalnya berkas plan.md berisi banyak tugas, fitur baru yang mau dibikin, dan seterusnya. Terus ada cara buat menyatakan tugas-tugas itu 'selesai dan terverifikasi'. Apakah laporannya memuat sepuluh poin dari rencananya, apakah UI-nya punya semua fitur yang jalan bener, apakah semua tesnya lolos. Habis itu dia nyuruh dirinya sendiri balik ke plan.md dan ngambil tugas berikutnya.

Saya lagi ngutak-atik ini buat manual rujukan tadi. Saya lagi bikin banyak komponen interaktif, jadi saya coba merancang semua potongan komponennya dulu, baru bikin alur kerja buat nyusun potongan-potongan itu jadi satu yang interaktif.

Ini juga alasan kenapa banyak banget orang nyeret skill ke dalam alur kerja mereka. Jalanin skill perencanaan, pecah tugasnya pakai skill PRD, terus skill riset buat tiap fitur, terus skill membangun, terus skill mengulas, terus skill menguji.

Semuanya soal merancang instruksi teks buat diikuti agen, sambil mastiin dia bisa nyentuh tool apa pun yang dia butuhin buat ngerjain tugasnya.

Bacaan lanjutan:

- [Loop Engineering](https://x.com/addyosmani/status/2064127981161959567) oleh Addy Osmani.
- [WTF is a loop](https://x.com/mvanhorn/status/2063865685558903149?s=20) oleh Matt Van Horn, walau agak berbau slop AI.

## Berita utama

Apple akhirnya punya produk AI sendiri, **[Siri AI](https://www.apple.com/in/newsroom/2026/06/apple-introduces-siri-ai-a-profoundly-more-capable-and-personal-assistant/)**. Bayangin ChatGPT setahun lalu, dengan dikte yang bagus, analisis gambar, dan sedikit interaksi sama aplikasi luar kayak Messages dan Maps. Lumayan, *kalau* dia beneran jalan. Siri AI yang baru pakai campuran model lokal dan awan (sebagian berbasis Gemini), semuanya di bawah [keluarga model AFM 3](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models). Model-model itu juga yang nyalain ["fitur AI" lain](https://www.apple.com/newsroom/2026/06/apple-intelligence-brings-powerful-ai-capabilities-into-everyday-experiences/) yang ditanam di dalam aplikasi. Saya lagi ngincer yang bisa vibe-coding ekstensi Safari dan Apple Shortcuts pakai bahasa Inggris biasa.

**[Sistem memori ChatGPT](https://openai.com/index/chatgpt-memory-dreaming/)** menjalankan proses latar buat nyimpen ingatan yang bisa kamu lihat dan sunting. Versi terbarunya mereka sebut Dreaming v3. Ingatannya lebih bagus, preferensi jangka panjangmu diikuti lebih ketat, dan dia mengoreksi dirinya seiring waktu.

**[Tulisan blog baru dari Anthropic](https://www.anthropic.com/institute/recursive-self-improvement)** ngeklaim developer sekarang nulis kode 8 kali lebih banyak dibanding 2025, dengan bantuan Claude, dan itu sekarang ikut membantu melatih Claude versi berikutnya. Karena itu mereka mendorong adanya "opsi" buat menjeda pengembangan AI kalau nanti dibutuhkan.

**[OpenAI membagikan tiga tujuan](https://openai.com/index/built-to-benefit-everyone-our-plan/)** buat fase berikutnya. Bikin peneliti AI yang otomatis, mempercepat ekonomi, dan ngasih AGI pribadi ke tiap orang di Bumi. Mereka juga [mengajukan S-1 rahasia](https://openai.com/index/openai-submits-confidential-s-1/) sambil ngeklaim nggak buru-buru mau IPO.

**[Chat inti NotebookLM](https://blog.google/innovation-and-ai/products/notebooklm/better-research-notebooklm/)** naik kelas dari sistem RAG lama ke sistem yang mirip agen, pakai harness Antigravity. Tiap notebook dapat satu komputer awan buat ngejalanin kode yang menganalisis berkas-berkas yang kamu unggah, dengan model Gemini 3.5 terbaru.

## Feed saya

- [Canvas punya Cursor](https://cursor.com/docs/agent/tools/canvas) bikin pengguna bisa nyalain aplikasi internal, dashboard, dan laporan yang bisa dibagikan ke orang lain. Satu lagi fitur "Claude Artifacts tapi versi 2026" dari para agen coding.
- Bisa nggak Claude jadi [ahli kimia](https://www.anthropic.com/research/making-claude-a-chemist)? Gimana kalau nyalain [agen buat biologi](https://www.anthropic.com/research/agents-in-biology)?
- [Firecrawl Workflows](https://github.com/firecrawl/firecrawl-workflows), skill yang bisa dipasang buat tugas web yang berulang, misalnya riset mendalam dan audit SEO.
- [Eloquent](https://developers.google.com/edge/eloquent), aplikasi transkripsi lokal dari Google, pakai Gemma.
- [FrontierCode](https://cognition.ai/blog/frontier-code), eval coding buat nguji apakah kodenya beneran bisa dirawat, bukan sekadar lolos tes.
- Panduan [memakai /goal di Codex](https://x.com/dkundel/status/2062650378089594955).
- [Fin Voice 2](https://fin.ai/voice), dukungan pelanggan lewat telepon yang natural, cepat, dan pintar.
- [Raindrop 2.0](https://x.com/benhylak/status/2062605176784187457) nangkep kegagalan di produksi, nyerahin ke agen coding kamu buat dibenerin, terus ngubahnya jadi eval biar nggak kejadian lagi.
- Cognition ngejamin kredit sampai [$10 juta kalau Devin nggak sesuai janji](https://devin.ai/guarantee) di kontrak enterprise tahunan.
- [skills.sh](https://vercel.com/changelog/the-skills-sh-api-is-now-available) dari Vercel sekarang punya API buat nanya ke koleksi 600 ribu lebih skill mereka.
- [Upstash Agent Analytics](https://x.com/upstash/status/2062588002635825628), 3 baris kode buat ngelacak lalu lintas AI dan agen ke situsmu.
- [Spiral dari Every](https://writewithspiral.com/), partner nulis buat manusia dan agen, lengkap sama stilometri, CLI, MCP dan API, plus gaya tim.
- Google bikin [paket AI murahnya makin murah](https://x.com/vikaskansalHQ/status/2064029977709084963), dari $7,99 jadi $4,99 sebulan, sambil ngasih ruang simpan dua kali lipat.

---

*Terjemahan internal, bukan untuk diterbitkan ulang. Naskah asli: [Hey Siri, meet AI](https://www.bensbites.com/p/hey-siri-meet-ai), Ben's Bites, 9 Juni 2026. Blok sponsor, ajakan berlangganan, dan bagian penutup tidak ikut diterjemahkan. Satu butir bertanda sponsor di berita utama (Workera Ambient) juga dilewati.*
