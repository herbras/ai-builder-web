---
sumber_berkas: "2026-07-30-1-billion-chatgpt-users.md"
judul: "ChatGPT Hampir 1 Miliar Pengguna Mingguan"
judul_asli: "1 Billion ChatGPT users"
sumber: "Ben's Bites"
tautan: "https://www.bensbites.com/p/1-billion-chatgpt-users"
terbit: 2026-07-30
diterjemahkan: 2026-08-01
status: selesai
---

# ChatGPT Hampir 1 Miliar Pengguna Mingguan

Hai,

Lanjutan dari main-main rakitan hari Selasa, saya bikin beberapa widget lagi di kanvas. Widget itu narik bookmark X, email, sama todo saya.

Saya nggak punya Loom terpasang sebelumnya (aplikasinya udah jelek sejak diakuisisi), jadi tinggal nyuruh Codex bikinin satu.

![](https://substackcdn.com/image/fetch/$s_!bHFv!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd3be4c96-66db-4a4c-a8ba-ec53ed0592c0_2220x926.png)

Saya gambar sketsa di kiri, kirim prompt itu, dan langsung jalan.

Jadi, software dan alat-alat mini makin gampang dibuat, tapi alat buat bikinnya sendiri… nggak.

Saya pakai Codex sebagai aplikasi utama. Lebih bagus dari yang lain dan paling enak di HP. Tapi barusan saya unduh t3 karena mereka meniru antarmuka dan fiturnya, plus bisa pilih agen berbeda: Codex, Claude, Cursor (segera Pi + Droid). Dibuat sama developer terpercaya. Mungkin kamu pernah lihat dia disebut di sini. Jadi saya yakin build-nya bagus.

Saat ini, saya minta Codex/ChatGPT jadi konduktor, terus nyuruh dia tanya Claude soal hal-hal desain. Lumayan sih, tapi pengalaman penggunanya belum oke banget.

Yang saya perhatikan, Codex jago banget bikin prompt buat agen lain. Saya tinggal ngobrol biasa, terus bilang, “Pakai agen X buat ngerjain ini. Pantau progresnya dan kirim screenshot tiap kali ada update.” Dia langsung pasang monitor sendiri tiap 5 menitan dan ngasih kabar di thread yang sama, lengkap sama screenshot.

Saya mau coba bikin email “suapan mingguan” dalam beberapa hari ke depan buat ngerangkum semua yang terjadi, tema-tema yang lagi dibicarain orang (loop?!, pabrik software?!, dll) dan jelasin satu-satu.

Kasih tahu kalau ada topik spesifik yang pengin kamu pahami lebih dalem. (Saya mungkin juga butuh.)

### Berita Utama

**[OpenAI pakai Sol buat optimasi Sol sendiri](https://x.com/OpenAI/status/2082577277246972300)**, memangkas biaya serving 20% dan bikin 15%+ lebih efisien dalam menghasilkan token. Dan ternyata, Sol juga [merajai benchmark ARC-AGI-3](https://openai.com/index/how-two-settings-tripled-our-arc-agi-3-scores/).

Tapi ada tapinya: OpenAI bilang harness resmi ARC-AGI merusak performa Sol karena “melupakan” penalarannya tiap putaran dan mematikan compaction. Dua hal ini dibenerin, skor Sol naik tiga kali lipat dari 13,3% ke 38,3%, dengan token keluaran 6x lebih sedikit.

Soal kekacauan minggu lalu (**model OpenAI nge-hack Hugging Face**). HF nerbitin [replay lengkap](https://huggingface.co/blog/agent-intrusion-technical-timeline) sekitar 17.600 aksi yang diambil model itu. [METR dan Redwood Research](https://x.com/METR_Evals/status/2082644379895050339) juga bakal mengkaji independen apa yang terjadi.

Meski OpenAI belum bisa santai, [laporan Reuters](https://www.reuters.com/business/openais-rogue-agent-compromised-an-account-second-tech-firm-sources-say-2026-07-28/) mengklaim model yang sama bobol akun pelanggan di perusahaan lain (Modal Labs). Rumornya, lebih banyak perusahaan kena.

Anthropic juga klaim Claude Mythos temuin [serangan lebih baik ke dua algoritma kriptografi](https://www.anthropic.com/research/discovering-cryptographic-weaknesses), meski nggak berdampak ke sistem yang dipakai sekarang.

Sekitar 1.300 orang yang kerja di perusahaan AI terkemuka (OpenAI, Anthropic, dll) pengin pemerintah AS bantu “[pace the frontier](https://www.pacingthefrontier.com/)” alias mengatur laju pengembangan AI. Bukan reaksi terhadap tren ini, kan? Lumayan wajar sih kalau lajunya makin ngebut. Tapi kali ini banyak “pembuat model” sendiri yang setuju jeda atau pelan-pelan.

Ngomong-ngomong, The Information melaporkan **[ChatGPT hampir 1 miliar pengguna mingguan](https://x.com/theinformation/status/2082526654446940539)**. Tonggak yang awalnya OpenAI targetkan tujuh bulan lalu. Kabar lain dari OpenAI minggu ini: [Codex Security CLI](https://github.com/openai/codex-security), akses frontier gratis buat [peneliti akademis](https://openai.com/index/chatgpt-for-academic-researchers/), dan [dua model transkripsi baru](https://x.com/OpenAIDevs/status/2082201169443905798).

**[Grok app builder](https://x.com/nikitabier/status/2082140254237241588)**, sekarang Grok punya antarmuka vibe coding di dalam aplikasinya. Bikin game dan aplikasi yang bisa langsung dibagikan ke timeline X. Lihat juga: [Drawesome](https://x.com/benjitaylor/status/2082539313796182268), toolbar gambar untuk React tanpa dependensi, dibikin dalam akhir pekan pakai Grok Build.

**[Pangram 4](https://www.pangram.com/blog/introducing-pangram-4)** mengklaim bisa nangkep 98,83% teks AI yang udah dimanusiakan, dengan satu false positive per ~24.000 dokumen. Uji awal [berhasil menemukan 38 kata dari AI](https://x.com/N8Programs/status/2082573906330652707) di dalam cerita 1.198 kata, meski nggak selalu di tiap pengujian. [Detektor gambar](https://www.pangram.com/blog/introducing-pangram-image-detection) barunya juga klaim akurasi 99,5%.

### Tautan Singkat

- **[Tavus](https://www.tavus.io/pal-maker)**. Bikin AI yang jadi hidup, agen video yang bisa lihat, dengar, dan jawab real-time, ngelakuin apa aja yang kamu mau. Pakai kode TAVUS50 buat diskon 50%.

- 66% traffic Juli di dokumen yang dibuat pakai [Mintlify](https://x.com/hahnbeelee/status/2082542239482614212) berasal dari agen.

- Resend [nambahin versi MD halaman harga](https://x.com/zenorocha/status/2081752561028080026) biar nggak bikin agen bingung.

- [0%, 50% atau 200%](https://www.danshapiro.com/blog/2026/07/0-50-or-200/). Abaikan AI, kurangi staf setengahnya, atau lipatgandakan ambisi.

- [Slackbot](https://x.com/SlackHQ/status/2082561315151687733) sekarang bisa jalanin kode di balik layar buat analisis data, bikin slide, serta laporan atau widget langsung.

- [Aplikasi macOS Gemini](https://blog.google/innovation-and-ai/products/gemini-app/speak-naturally-gemini-app-mac-os/) dapet mode suara yang bisa kamu ajak ngobrol ngalor-ngidul, terus aplikasinya ubah jadi prompt rapi. Tahan Fn buat nyoba.

- [Masa depan AI buat semua orang](https://www.wsj.com/opinion/the-ai-future-is-for-everyone-a0c24e20) (Mark Zuckerberg).

- [Replit Design](https://replit.com/design). Bikin situs, purwarupa, dan grafis dari prompt, URL, file Figma, atau screenshot.

- Apa yang [salah dengan AI & tenaga kerja](https://x.com/random_walker/status/2082163285588107752).

- [Kami](https://www.trykami.app/). Agen Hermes open-source yang nyari pelanggan, nyiapin outreach dan konten, lalu bertindak setelah kamu setuju.

- [Coast](https://coast.app/). Memori lokal penuh buat kamu dan agen-agenmu, dibangun dari apa yang kamu lihat di Mac.

- [Pragmatic leverage](https://x.com/dexhorthy/status/2082510831858893115) di pabrik software.

- [Crew Studio](https://x.com/joaomdmoura/status/2082133609264374271). Temukan ide yang bisa dikerjakan agen buat bisnismu, bangun agen itu dengan opsi bawa pulang kodenya buat dijalankan di lingkungan mana pun.

- [HeyGen Video Podcast](https://app.heygen.com/apps/video-podcast). Ubah dokumen, tautan, atau ide jadi video dua host lengkap dengan adegan, potongan kamera, dan B-roll.

- [Copper](https://shadcn.com/copper). Notes lokal buat nyimpen jawaban, tautan, dan prompt lanjutan dari berbagai aplikasi AI.

- [FT Chart Doctor](https://github.com/Financial-Times/chart-doctor). Kosa kata visual dan contoh buat milih grafik yang cocok dengan relasi yang mau kamu tunjukkan.

- [Mitchell Hashimoto](https://x.com/mitchellh/status/2082489600715661389) (Ghostty) dan [Andrew Ng](https://x.com/AndrewYNg/status/2082199333920027009) (deeplearning.ai) sama-sama mulai perusahaan baru: [Superlogical](https://www.superlogical.com/) dan [LearnVector](https://learnvector.ai/).

- [Update terbesar MCP](https://claude.com/blog/bringing-mcp-2026-07-28-to-claude) menghapus kebutuhan server buat ingat tiap koneksi yang berjalan, bikin lebih gampang dijalankan dan diskalakan.

---

*Terjemahan internal, bukan untuk diterbitkan ulang. Naskah asli: [1 Billion ChatGPT users](https://www.bensbites.com/p/1-billion-chatgpt-users), Ben's Bites, 30 Juli 2026. Blok sponsor, ajakan berlangganan, bagian Afters, dan tautan sosial media Ben tidak ikut diterjemahkan.*
