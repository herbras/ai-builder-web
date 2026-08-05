---
sumber_berkas: "2026-06-11-new-claude-model-fable.md"
judul: "Model Claude baru, Fable"
judul_asli: "New Claude model - Fable"
sumber: "Ben's Bites"
tautan: "https://www.bensbites.com/p/new-claude-model-fable"
terbit: 2026-06-11
diterjemahkan: 2026-08-03
status: selesai
---

# Model Claude baru, Fable

Halo semuanya,

Kayak banyak orang lain, saya lagi nyobain Fable. Cuma kayaknya saya belum ngasih dia tugas yang beneran berat, jadi lompatan besar yang orang-orang ributin itu belum kerasa buat saya. Walaupun, karena saya lagi ngerjain esai visual yang interaktif buat manual rujukan saya, saya udah nguji generasi sekali jalan buat macam-macam topik biar bisa main sama anak-anak. Cara main piano, cara kerja tetris, cara kerja gunung berapi. Mereka seneng banget gedor-gedor keyboard saya buat ngeliat komponennya hidup.

Dia lebih irit ngomong dibanding Opus. Saya makai agen sebagai lawan bicara bolak-balik, jadi saya butuh dia agak cerewet. Model GPT itu to the point banget, model Claude biasanya lebih bertele-tele. Jadi menurut saya Fable ada di titik pas buat saya, soalnya sampai sekarang saya masih lebih suka 'vibe' cara model Claude mikir bareng saya.

Tapi dia lambat. Nah, kecepatan itu urusan besar buat saya karena saya nggak bisa aktif ngejalanin banyak agen sekaligus, konteks saya udah cukup sering loncat gara-gara ADHD. Tapi saya butuh kecepatannya. Jadi saya kepikiran nurunin penalaran dari High atau XHigh ke tingkat yang lebih rendah, cuma rasanya salah aja milih kecerdasan yang lebih rendah. Padahal saya tahu itu kemungkinan besar cuma buang-buang token.

Composer 2.5 Fast dari Cursor itu model tercepat yang pernah saya coba, dan saya beneran seneng makai dia di Pi. Dia mecahin kacanya buat saya, dan jujur GPT 5.5 juga. Mereka cepat, jadi saya bisa nggilas banyak kerjaan dalam waktu singkat.

Selalu jadi lempar koin antara harga, kecepatan, dan vibe sih.

Saya yakin GPT 5.6 atau 6 udah di tikungan, dan kayaknya OpenAI lagi berusaha keras mastiin vibe-nya sejajar sama model Claude, kalau mereka mau hype Codex terus jalan.

## Berita utama

**[Fable 5, model baru dari Claude](https://www.anthropic.com/news/claude-fable-5-mythos-5)**, itu versi "lebih aman" dari Mythos, model Anthropic yang belum dirilis, yang kata mereka berisiko besar buat keamanan siber dan cuma dibuka buat perusahaan tertentu. Fable melompat jauh di atas Opus 4.8 di benchmark, walau nggak sejauh itu kalau dibanding GPT 5.5. [Ethan Mollick](https://www.oneusefulthing.org/p/what-it-feels-like-to-work-with-mythos) dan [Dan Shipper](https://every.to/vibe-check/anthropic-mythos-our-fable-vibe-check) sama-sama percaya dia membuka kemampuan baru. Bagian besarnya, dia sanggup kerja lebih lama dan melahirkan puluhan subagen secara andal tanpa kehilangan konteks tugas utamanya.

![Grafik perbandingan performa dan biaya Fable versus Opus](https://substackcdn.com/image/fetch/$s_!khDe!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F03a34d3d-545d-4b95-85b7-4c1cf55156d2_1920x1080.webp)

*Berdasarkan grafik ini, Fable medium performanya lebih bagus dari Opus xhigh sekaligus lebih murah.*

Fable cuma ada di paket langganan Claude sampai 22 Juni. Setelah itu Anthropic berencana mindahin pemakaian Fable ke kredit berbayar, sampai kapasitas mereka cukup buat menyajikannya ke semua orang. Harganya 2 kali lipat Opus, sementara Mythos dulu 5 kali lipat Opus.

Bareng peluncuran Fable, Anthropic ngenalin kebijakan baru. Fable bakal ["diam-diam" menyabotase kerjaanmu](https://x.com/SemiAnalysis_/status/2064482714149896431) kalau kamu pakai dia buat kerjaan yang berkaitan sama ML atau AI. Ini bikin ribut besar, dan Anthropic akhirnya [menarik sebagian](https://x.com/ClaudeDevs/status/2064949876463645026) bagian "diam-diam" itu.

Contoh lain Fable dipakai orang. [Buat refactor](https://x.com/dexhorthy/status/2064747631885398231) biar kodenya bersih, buat [nyunting video](https://x.com/trq212/status/2064826394589442448), bahkan buat [bikin penyunting markdown](https://x.com/sawyerhood/status/2064444395727036811).

**[Gemini 3.5 Live Translate](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-3-5-translate/)**, model baru dari Google yang menerjemahkan suara ke suara secara langsung di 70 lebih bahasa. Udah jalan di Gemini API dan Google Translate, dan sebentar lagi masuk Google Meet.

**Implikasi test-time compute skala besar**. Performa model dipengaruhi seberapa banyak waktu, komputasi, atau anggaran yang tersedia buat dia nyelesein satu tugas. Jadi perusahaan mestinya ikut melaporkan variabel-variabel itu waktu mereka ngumumin hasil benchmark.

## Feed saya

- Claude Code sekarang bisa punya [subagen bersarang](https://x.com/bcherny/status/2064327225504403752). Tiap subagen bisa melahirkan subagen lagi, sekarang sampai kedalaman 5 lapis.
- [Pemilih model di ChatGPT](https://help.openai.com/en/articles/6825453) diperbarui. Pertama, semua model generasi GPT-5 ditampilkan. Kedua, tingkat mikirnya disederhanain jadi Instant, Medium, High, Extra High, dan Pro, persis kayak di Codex.
- [Missions](https://x.com/FactoryAI/status/2064764834928107914) sekarang tersedia di Factory Desktop.
- [Skribe](https://www.skribe-editor.com/), aplikasi nulis markdown yang mendahulukan lokal, lengkap sama partner AI buat mengulas.
- [Harness python mungil](https://github.com/adewale/skill-eval-harness) buat ngejalanin eval ke skill-mu. Skill itu ningkatin performa modelnya, atau malah bikin buruk?
- [pr.video dari Mainframe](https://mainframe.app/review) buat ngubah PR GitHub apa pun jadi video bernarasi, biar bisa ngulas perubahannya tanpa perlu ngeliat diff kodenya.
- Esai baru Dario Amodei soal [pembuatan kebijakan](https://darioamodei.com/post/policy-on-the-ai-exponential) yang sanggup ngikutin laju perkembangan AI. Enak dibaca, cuma di banyak bagian rasanya "percaya aja sama gue".
- [Supermemory](https://x.com/DhravyaShah/status/2064749237498519923) sekarang bisa kamu hosting sendiri secara lokal.
- [DiffusionGemma](https://blog.google/innovation-and-ai/technology/developers-tools/diffusion-gemma-faster-text-generation/), model open-weights baru dari Google yang pakai arsitektur berbeda (difusi, bukan transformer) buat dapat percepatan 3 sampai 5 kali dengan performa kurang lebih sama.
- [Agen sekarang bisa daftar sendiri di Firecrawl](https://x.com/firecrawl/status/2064387335794434281).

## Catatan ngoprek

*oleh [Keshav](https://www.x.com/keshavatearth)*

Saya lagi bikin aplikasi speech-to-text yang sepenuhnya lokal, mirip Wispr Flow, Monologue, atau Superwhisper, bedanya nggak ada data yang dikirim ke server mereka. Sebagian dorongannya dari pengen main-main sama model lokal, sebagian lagi dari rasa bersalah karena bayar tool sejenis yang jarang saya pakai.

Aplikasinya saya kasih nama **Option AFK**, dan begini cara saya bikin dia dalam 3 sampai 4 hari yang kesebar beberapa minggu terakhir.

1. Minta Opus 4.7 nulis skrip Python sederhana biar Parakeet 0.6B punya Nvidia jalan di M3 Air saya. Saya uji di peramban, dan akurasi serta kecepatannya di atas dugaan saya.
2. Pakai Computer Use punya Codex buat ngaudit layar per layar tool yang selama ini saya bayar, terus mendokumentasikan semua fiturnya lengkap sama tangkapan layar. Ini bisa saya kerjain di paket $20 dalam satu sesi, dan cuma sekali kena batas 5 jam.
3. Habis itu mulai bikin aplikasi macOS-nya pakai Opus 4.8, dengan hasil audit tadi sebagai rujukan. Waktu bikin ini, Opus 4.8 milih satu SDK yang saya sendiri nggak tahu ada, buat nyambungin hal-hal kayak memecah catatan suara panjang jadi potongan-potongan dan mempercepat pemrosesan modelnya.

SDK yang dimaksud, [fluidaudio](https://github.com/FluidInference/FluidAudio), buat menjalankan model transkripsi dan TTS di macOS secara lokal.

Kemarin saya dapat versi aplikasi yang jalan, dibantu Fable 5, dan sekarang udah saya pakai di perangkat sendiri. Bentuknya begini.

![Tangkapan layar aplikasi Option AFK di macOS](https://substackcdn.com/image/fetch/$s_!rqcc!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F518f6620-0eec-4d0d-b5cc-41fa0090f2e2_2146x1302.png)

Dia juga mendukung unggah catatan suara sebagai berkas, termasuk yang panjang, terus ditranskrip tanpa biaya tambahan.

Rencananya aplikasi ini saya rilis begitu pendaftaran Apple Developer Program saya beres. Kamu mau pakai nggak?

---

*Terjemahan internal, bukan untuk diterbitkan ulang. Naskah asli: [New Claude model - Fable](https://www.bensbites.com/p/new-claude-model-fable), Ben's Bites, 11 Juni 2026. Blok sponsor, ajakan berlangganan, dan bagian penutup tidak ikut diterjemahkan. Satu butir bertanda sponsor di berita utama (laporan harga Orb) juga dilewati.*
