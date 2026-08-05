---
sumber_berkas: "2026-05-19-can-i-get-my-agents-on-the-phone.md"
judul: "Agen saya bisa dihubungi lewat HP nggak?"
judul_asli: "Can I get my agents on the phone?"
sumber: "Ben's Bites"
tautan: "https://www.bensbites.com/p/can-i-get-my-agents-on-the-phone"
terbit: 2026-05-19
diterjemahkan: 2026-08-03
status: selesai
---

# Agen saya bisa dihubungi lewat HP nggak?

Halo semuanya,

[Google I/O mulai hari ini](https://blog.google/innovation-and-ai/technology/developers-tools/io-2026-save-the-date/), dan Logan nge-tweet, "[Modelnya itu produknya](https://x.com/OfficialLoganK/status/2056107524802457887)". Beredar kabar model Gemini terbaru skor benchmark-nya mirip GPT 5.5. Kita lihat aja nanti gimana rasanya waktu beneran dipakai, soalnya model-model sebelumnya juga skornya bagus tapi nggak enak diajak kerja.

Waktu modelnya udah sebagus itu, harness bakal jauh berkurang pentingnya. Cuma saya nggak mikir hari itu jatuh hari ini sih. Nah, soal itu, peran harness kemungkinan cuma bergeser. Alih-alih ngatur tool mana yang dipakai dan gimana, prompt sistem, dan pengelolaan konteks, dia bisa jadi ngatur agen, sandboxing, plus urusan lokal dan awan.

Saya mulai makai Codex di HP… tapi jujur nggak sering-sering amat. Banyak harness agen sekarang punya cara ngendaliin sesimu dari HP. Claude Code punya /remote-control, Pi bisa bikin sendiri (saya pakai yang lewat telegram), dan Droid punya web mobile plus komputer Droid.

Kerjaan saya yang berbasis HP sekarang lebih banyak brainstorming ketimbang membangun. Dan saya sering banget loncat-loncat antara semua opsi itu.

Dulu saya makai bot OpenClaw kayak orang kecanduan, tapi udah berminggu-minggu ini saya nggak nyapa dia sama sekali.

Mungkin ngaruh juga karena sekarang saya lagi fokus ke satu hal utama, 'kursus' itu. Yang sebenernya lebih mirip pustaka atau manual rujukan soal gimana saya mikirin agen, gimana saya nyetir mereka, dan gimana saya membangun bareng mereka.

## Berita utama

**[Codex sekarang nyambungin Mac kamu ke HP kamu](https://openai.com/index/work-with-codex-from-anywhere/)**. Kamu bisa mulai tugas dari HP, tapi kerjaan aslinya tetap jalan di Mac, devbox, atau mesin jarak jauhmu. Artinya berkas, penyiapan, dan kredensial tetap di tempatnya, sementara kamu bisa menyetujui perintah, jawab pertanyaan, dan ngulas diff dari HP. Pembaruan ini juga bawa Hooks ke Codex.

Anthropic **[mengakuisisi Stainless](https://x.com/AnthropicAI/status/2056419620643541012)**, platform buat bikin SDK yang juga dipakai OpenAI, dan layanannya mereka tutup. Di konferensi London mereka, sandbox yang di-hosting sendiri dan tunnel MCP juga ditambahkan ke **[Claude Managed Agents](https://x.com/claudeai/status/2056645485696315581)**, produk "menjalankan agen jadi gampang" buat perusahaan.

**[Cloudflare menguji Mythos punya Anthropic](https://blog.cloudflare.com/cyber-frontier-models/)** ke 50 repo mereka. Ringkasan cepatnya begini. Mythos jago banget nyium serangan beneran, yang seringnya berupa banyak celah kecil yang nyambung jadi rantai. Terus, satu model, sepintar apa pun, tanpa harness yang bagus bakal ninggalin banyak hal yang belum ketemu. Dan yang terakhir, "temukan bug cepat, tambal lebih cepat" itu bukan ide bagus. Tim mestinya fokus bikin bug lebih susah dirantai, walau bug-nya tetap ada, dan lebih susah dieksploitasi.

**[Composer 2.5 punya Cursor](https://cursor.com/blog/composer-2-5)** udah keluar, sebagian dilatih di GPU SpaceX. Benchmark pilihan yang Cursor laporin naruh modelnya kira-kira sejajar sama Opus 4.7-xhigh dan GPT-5.5-high, dengan harga jauh lebih murah.

## Feed saya

- Dua startup AI yang layak diawasi, [Magicpath (kanvas desain)](https://x.com/skirano/status/2054975534539370708) dan [Raindrop AI (mantau agen di produksi)](https://www.raindrop.ai/workshop/). Dua-duanya bikin produk mereka bisa dipakai agen coding dari luar kayak Claude Code atau Codex.
- [Grok dan xAI pun sekarang punya CLI coding](https://x.ai/cli). Kita lihat Google ngapain sama Gemini CLI di I/O hari ini.
- [Linear Agent](https://x.com/karrisaarinen/status/2054993293210259752) sekarang bisa baca basis kode langsung buat nyusun hipotesis, nyelidikin pertanyaan dukungan, nyari siapa yang pernah ngerjain satu fitur, dan lainnya.
- Praktik terbaik buat [menjalankan Claude Code dalam skala besar](https://claude.com/blog/how-claude-code-works-in-large-codebases-best-practices-and-where-to-start).
- Pendiri Citadel, Ken Griffin, salah satu orang yang anti hype AI, sekarang bilang mereka mulai lihat [pekerjaan berketerampilan tinggi "diotomasi" AI](https://youtu.be/Csjy_A3Kj9s?t=1319).
- [Browse.sh](https://browse.sh/) dari Browserbase, katalog sumber terbuka berisi skill dan playbook biar agen bisa ngerjain tugas di internet.
- [Watchmen](https://github.com/firstbatchxyz/watchmen), berkas skill yang harusnya udah kamu punya dari sesi-sesi lamamu. Lokal dan sumber terbuka.
- [Devin Auto-Triage](https://x.com/cognition/status/2056396941181727210) mantau bug, alert, dan insiden, nyelidikin, terus balik bawa konteks, langkah berikutnya, atau satu PR.
- [Motus Tracing](https://x.com/JiaZhihao/status/2055327218415341978), observabilitas sumber terbuka buat agen AI.
- [designmd.sh](https://x.com/nozmen/status/2056396698688122910), registri publik buat berkas DESIGN.md, biar agen bisa paham design system langsung dari repo.
- [Jason Liu soal codex maxxing](https://jxnl.github.io/blog/writing/2026/05/10/codex-maxxing/), primitif harian buat thread yang awet, memori bersama, dan menjaga Codex tetap berguna di alur kerja beneran.
- [Beta Taste MCP](https://buildwithtaste.com/product/mcp), preferensi desain yang bisa dibawa-bawa ke Codex, Cursor, Claude Code, dan lainnya.
- Claire Vo dan Thariq soal "[HTML itu markdown yang baru](https://youtu.be/Qrpm7E80wQ0)", soal makai artifact HTML sebagai spesifikasi, mikro-UI, dan konteks agen yang enak dibaca manusia.
- [Notion Worker punya Brian Lovin](https://x.com/brian_lovin/status/2056444390940516409) nyinkronin orang-orang yang kamu ikuti di X ke basis data Notion, plus pengayaan AI kalau mau.
- Dek terbaru Benedict Evans, "[AI Is Eating The World](https://www.ben-evans.com/presentations)".
- Coatue bilang kerangka AI mereka bergeser dari "ikuti GPU-nya" jadi "[ikuti gigawatt-nya](https://x.com/coatuemgmt/status/2055408437782290480)".

---

*Terjemahan internal, bukan untuk diterbitkan ulang. Naskah asli: [Can I get my agents on the phone?](https://www.bensbites.com/p/can-i-get-my-agents-on-the-phone), Ben's Bites, 19 Mei 2026. Blok sponsor, ajakan berlangganan, dan bagian penutup tidak ikut diterjemahkan.*
