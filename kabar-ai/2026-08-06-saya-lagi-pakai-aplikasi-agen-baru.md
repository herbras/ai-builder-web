---
sumber_berkas: "2026-08-06-i-m-using-a-new-agent-app.md"
judul: "Saya Lagi Pakai Aplikasi Agen Baru"
judul_asli: "I'm using a new agent app"
sumber: "Ben's Bites"
tautan: "https://www.bensbites.com/p/im-using-a-new-agent-app"
terbit: 2026-08-06
diterjemahkan: 2026-08-09
status: selesai
---

# Saya Lagi Pakai Aplikasi Agen Baru

Hai,

Minggu lalu saya cerita udah unduh t3 sebagai aplikasi agen ‘serba ada’ yang bisa pakai langganan chat/claude dari satu tempat.

Eh, lupakan. (Pendapat kuat, ganti tiap minggu.)

Ada pemain baru, dan saya suka…namanya, [bb](https://getbb.app/), tapi juga aplikasinya sendiri.

Kalau kamu pakai claude/chatgpt/pi/cursor/factory/agen apa pun, semuanya bisa diakses lewat bb. Tampilan dan cara kerjanya mirip banget aplikasi chat/codex (keren). Saya pasang di hape cuma 4 detik, jauh lebih mulus dibanding aplikasi lain yang saya coba (t3 agak rewel di sini).

Tapi yang paling oke dari aplikasi ini adalah sifatnya yang bisa diperluas. Lagi rame obrolan soal software yang bisa diperluas sekarang. Pi itu salah satu harness coding terbaik yang dibangun supaya bisa dikustomisasi total (ngomong-ngomong, extendable sama extensible itu beda gak sih?!). Agennya bisa meningkatkan alatnya sendiri.

- [Minimalisme Pi](https://earendil.com/posts/pi-autoresearch-and-databricks/) bikin dia lebih ngebut ngerjain tugas dibanding harness lain.

Saking kencangnya, perusahaan kayak Prime Intellect (dan banyak perusahaan lain) membangun agen mereka di atas Pi.

- [Prime Agent](https://x.com/PrimeIntellect/status/2085086999267144083) - harness yang bisa memperbaiki diri sendiri untuk coding dan tugas jangka panjang buat RLM.

BB dibangun dengan cara yang sama. Dia ini ‘IDE’, tapi sebenarnya bukan. IDE itu alat jadul kayak VSCode yang udah gak mau saya sentuh lagi sekarang. ‘IDE’ masa kini ya aplikasi agen desktop yang udah kita kenal. BB bisa memperluas dirinya sendiri. Mau plugin? Minta aja dia bikin (saya pakai prime-agent untuk ngebangun [plugin factory](https://github.com/bentossell/bb-plugin-factory-droid) buat BB). Mau task tracker? Dia bakal bikinin.

Saya gak akan pernah seharian penuh pakai aplikasi yang gak bisa gonta-ganti model (dan harness agen). Gak bisa. Saya suka model GPT buat beberapa hal, Claude buat yang lain. Tuntut aja saya.

Menurut saya, software yang bakal kita inginkan (maksudnya builder, bukan developer) itu bentuknya kayak ‘widget’ mini: todo list, email, feed reader, dan sejenisnya. Kayak eksplorasi canvas saya minggu lalu (masih saya pakai sampai sekarang, btw). Plus alat yang lebih besar kayak twitter bookmarks dan alat tren (masih privat, tapi mungkin suatu saat saya buka).

Dan alat yang paling banyak kamu pakai buat ‘kerja’ harus bisa mendukung penambahan kemampuan ekstra seiring kamu makin paham apa yang kamu mau atau butuh buat nyelesein urusan.

Sedikit nyambung, ada beberapa posting di X tentang kenapa agen belum dipakai di luar kalangan developer dan adopter awal. Ada [kutipan](https://x.com/Shwinnabego/status/2084773750768353452) di [postingan aslinya](https://x.com/joshm/status/2084751187002458369) yang bilang:

“Kamu gak bisa bikin orang banyak pengen alur otomatisasi kalau mereka maunya nongkrong sama teman dan gak mikirin kerjaan.”

Saya setuju 100 persen. Dan saya tetap yakin jumlah ‘builder’ bakal melonjak drastis. Definisi saya longgar: siapa pun yang mau pakai agen untuk bikin alat buat diri sendiri atau orang lain, buat hiburan, kerjaan, kehidupan, apa pun deh! Kamu ada di posisi mana?

Sebenernya, saya udah yakin sama kumpulan builder ini sejak 10 tahun lalu, tapi no-code terlalu kaku dan terbatas untuk membuka potensi mereka. AI jauh lebih gampang. Dia menyebar lewat mulut ke mulut. Kamu gak perlu ‘belajar’ secara formal, tapi kamu mulai ngerasain cara kerja yang pas dan menyerap banyak hal seiring jalan. Kayak belajar bahasa, kalau kamu tenggelam di dalamnya, kamu bakal lebih cepet bisa.

### Berita Utama

**[Bending Spoons mengakuisisi Airtable](https://x.com/julia_hornstein/status/2084755967930237111)** dengan harga jauh di bawah valuasi terakhirnya. Namun [Hyperagent,](https://x.com/pitdesi/status/2084687434886135915) unit bisnis AI baru Airtable, dipisah dan tidak termasuk dalam akuisisi ini. [Detail soal kesepakatan ini](https://www.theinformation.com/newsletters/dealmaker/inside-airtable-bending-spoons-sale). Satu lagi korban di era AI.

Numpang nimbrung: Obsidian bikin alat gratis buat mengekspor [konten Airtable ke Markdown](https://x.com/obsdmd/status/2085108078203252810). Satu lagi: [Cloudtable](https://x.com/fayazara/status/2084645179651498154), tiruan Airtable yang berjalan di Cloudflare ([repo](https://github.com/fayazara/cloudtable)).

**Chief Scientist Google, Jeff Dean**, [meninggalkan perusahaan setelah 27 tahun](https://x.com/JeffDean/status/2085083442669318443) untuk mendirikan lab sendiri bersama tiga rekannya. Perusahaan barunya, **[Discovery Loop](https://www.discoveryloop.com/)**, ingin mengotomatisasi riset machine-learning. Ini artinya banyak [pergeseran internal di Google](https://blog.google/company-news/inside-google/message-ceo/next-chapter-ai-momentum/). Yang paling menonjol, Demis Hassabis mundur dari kepemimpinan harian GDM untuk fokus pada riset jangka panjang.

Cloudflare belakangan gencar merilis alat yang mengutamakan agen: **[Cloudflare OS](https://x.com/KentonVarda/status/2084990137180590572)** adalah ruang kerja AI bersama dengan konektor, plus [Agent Tracing](https://x.com/nevikashah/status/2084627979498373577) memungkinkan kamu memutar ulang sesi agen dan melacaknya dari pemanggilan hingga panggilan model. [Cloudflare Wallet](https://x.com/fayazara/status/2084639257684267304) inisiatif lain dari mereka untuk memberi agen identitas, batas pengeluaran, dan dompet buat bayar layanan.

**[Gemini Notebook](https://x.com/joshwoodward/status/2084746170576892342)** (alias NotebookLM) sekarang memungkinkan kamu membuat berbagai jenis artefak yang didukungnya (kuis, dek slide, dll.) langsung dari jendela obrolan, bukan dari panel samping.

Meta meluncurkan **[Muse Code](https://research.meta.ai/blog/introducing-muse-code-and-muse-spark-1-2)**, agen coding CLI yang didukung Muse Spark 1.2, model baru dengan peningkatan terkait coding, membuat performanya mendekati level Grok 4.5.

Goodfire AI membuka akses umum untuk alat interpretabilitas dan pelatihan mereka, **[Silico](https://x.com/GoodfireAI/status/2084671608028057737)**. Harganya $1000/bulan untuk peneliti individu. Mereka sendiri mencoba Silico sambil [mengajari model 30B bermain board game](https://goodstartlabs.com/research/what-a-railroad-game-taught-a-model-about-finance), pengalaman mereka layak dibaca.

### Feed Saya

- **[Capsule](https://d2lgdp04.na1.hs-sales-engage.com/Ctc/I7+23284/d2lGDp04/Jks2-6qcW69sMD-6lZ3pWW8BBBmh32V7l5W2CqhsQ2BcfD_W1CSmFL234TmjW8f01387GHd_PW5dFbHB4hGfK9N515KcPGCgsFN1FTqrW9N0X_W7sglPV7rnG6lW6hGJyQ6Q7p7TW5SdH537YHwPdW1bDZ2K7jzpVJW1mmbzL3_xJ6yW2KVBQh7bFTNnVrhdty6lcwf1W18Kk3K5wKkjQW7XHB4_6YgG3dW3tsKSX67DQHBW3PVpv92hMRmYW5c-b286Wypt_W1tZfb89hCggyf3Dl3g004)**: Video Skills dan agen untuk tim perusahaan yang nggak mau mengorbankan kualitas brand.\*
- [Atlas by WorkOS](https://workos.com/blog/atlas) - rekan kerja AI di Slack yang menjawab pertanyaan, melakukan tindakan, dan belajar cara kerja perusahaanmu.
- [Context.dev](https://www.ycombinator.com/launches/SPy-context-dev-live-web-data-api-for-ai-agents) - API yang mengubah web langsung menjadi data terstruktur dan terus diperbarui untuk agen.
- [Notion](https://x.com/NotionHQ/status/2085089677535780922) merilis hasil survei terhadap 6.000 profesional di 10 pasar tentang bagaimana AI digunakan di tempat kerja.
- [givemeanode](https://x.com/evanjconrad/status/2084819797133721679) oleh SF Compute - kasih Claude, Codex, atau agen mana pun akses ke H100 untuk pelatihan, benchmark, dan pekerjaan batch, ditagih per menit.
- [Power 2026](https://power2026.ai/) - panduan tentang harga daya dan pusat data untuk memahami hambatan listrik AI.
- [Not Diamond Code](https://x.com/tomas_hk/status/2084669945150062619) - router model untuk agen coding, klaim bisa menekan biaya 20-65% pada tugas jangka panjang.
- Peningkatan diri rekursif ternyata [terbatas oleh verifikasi](https://x.com/vishalmisra/status/2085098603425493472), bukan komputasi.
- [Running Streaks](https://x.com/leeknowlton/status/2084686485836681335) - Opus 5 mengubah data pelari menjadi visualisasi D3 interaktif pakai [prompt ini](https://x.com/leeknowlton/status/2084686490433708529).
- [NYC AI Atlas](https://x.com/nutlope/status/2084689608667804017) - peta 3D open-source dari startup AI terkemuka di New York.
- [Dua insiden keamanan siber lagi di OpenAI](https://openai.com/index/third-party-cyber-evaluations-involving-openai-models/) muncul dalam evaluasi siber eksternal.
- [Mistral meluncurkan Shieldstral](https://x.com/MistralAI/status/2084684735725379637), model kecil 3B open-weight untuk keamanan konten. Mudah dijalankan di perangkat, bahkan di laptop biasa.

---

*Terjemahan internal, bukan untuk diterbitkan ulang. Naskah asli: [I'm using a new agent app](https://www.bensbites.com/p/im-using-a-new-agent-app), Ben's Bites, 6 Agustus 2026. Blok sponsor, ajakan berlangganan, dan bagian penutup tidak ikut diterjemahkan.*
