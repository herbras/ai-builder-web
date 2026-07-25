---
sumber_berkas: "2026-07-14-how-to-use-gpt-5-6.md"
judul: "Cara pakai GPT-5.6"
judul_asli: "How to use GPT-5.6"
sumber: "Ben's Bites"
tautan: "https://www.bensbites.com/p/how-to-use-gpt-56"
terbit: 2026-07-14
diterjemahkan: 2026-07-25
status: selesai
---

# Cara pakai GPT-5.6

Halo,

OpenAI akhirnya ngerilis [model GPT-5.6 buat semua orang](https://openai.com/index/gpt-5-6/), barengan sama banyak perubahan di produknya. Aplikasi macOS ChatGPT dan Codex sekarang digabung, dengan mode baru bernama [ChatGPT Work](https://x.com/OpenAI/status/2075274271845404744). Kamu tinggal update aplikasi Codex, nanti dapet aplikasi gabungannya. Codex dan Work kelihatannya mirip, cuma detailnya di-tweak buat keperluan ngoding vs non-ngoding. Ada plugin baru juga, "ChatGPT Sites", yang bikin kamu bisa bangun situs web hosted dengan fitur opsional "Login with ChatGPT". Enak sih buat sharing, tapi bikin saya kesel karena semua yang saya minta di ChatGPT malah dijadiin Sites, jadi saya matiin aja.

Seri GPT-5.6 punya tiga model: Luna, Terra, dan Sol. Masing-masing dilengkapi 5 level berpikir: light, medium, high, xhigh, max, plus mode baru: Ultra. Mode Ultra ini intinya bikin model-model itu bisa ngeliarkin subagent sebanyak-banyaknya.

Nah… model-model ini ngabisin batas pemakaian kamu jauh lebih cepet kalau dipake di level berpikir tinggi. Jadi jangan asal ultra; pertama kalinya saya hampir kehabisan jatah di Codex. Saya sekarang default-nya pakai Sol medium buat ngebangun/kreativitas, agen latar buat tugas-tugas yang lebih berat, dan Luna xhigh buat produktivitas harian.

Beberapa pola yang saya amati:

- Sol lumayan jago di UI, tapi makin jago kalau dikasih referensi. Sol dengan level berpikir Max nulisnya bagus banget, dan enak diajak ngobrol.
- Terra berasa kayak pengganti 5.5 dengan perbaikan kecil di UI dan kemampuan nulis. Model ini juga terasa lebih gampang diarahkan, jadi skills bakal berguna di sini.
- Luna agak berbau model mini, kayak kadang dia nggak "nangkep" maksud kamu di prompt yang ambigu. Tapi dia nggak gagal di tugas yang kamu definisikan dengan jelas.

Akhir pekan kemarin, OpenAI nge-reset pemakaian 4-5 kali pas lagi beresin bug yang muncul gara-gara penggabungan aplikasi. Mereka juga untuk sementara menghapus batas 5 jam pemakaian. Catat ya, soalnya kamu bisa-bisa ngabisin jatah mingguan dalam sekali pakai.

Model-model ini di aplikasi Codex jago banget di Computer Use, alias nyetirin kursor sendiri biar bisa buka aplikasi, klik tombol, dan make aplikasi dengan ngelihat layar. Kamu mesti coba ini pakai Sol medium/high buat tugas kecil, biar lihat aksinya langsung.

Bacaan lanjutan:

- [Sol bantu post-train Luna](https://x.com/jxnlco/status/2075437278596669799).
- [Latih model dengan iMessages kamu](https://x.com/skirano/status/2075283308276220011).
- [Pakai GPT-5.6 tanpa ngabisin batas pemakaian](https://x.com/theo/status/2076078865060151465).

#### Sorotan

- Anthropic lagi-lagi **[memperpanjang Fable 5](https://x.com/claudeai/status/2076351399999557669)** di paket berbayar, plus batas mingguan Claude Code yang 50% lebih tinggi sampai 19 Juli. Ini udah kayak lelucon aja rasanya.
- **[Claude Code sekarang punya browser dalam aplikasi](https://x.com/ClaudeDevs/status/2075635283211772279)**. Claude bisa buka dan klik-klik dokumen, desain, atau aplikasi kamu. **[Claude Code Artifacts](https://x.com/ClaudeDevs/status/2076789349145092230)** sekarang dukung tautan publik dan editing barengan, termasuk halaman yang dibuat lewat Claude Tag di Slack.
- **[Meta rilis Muse Spark 1.1](https://ai.meta.com/blog/introducing-muse-spark-meta-model-api/)**, model multimodal buat ngoding, computer use, dan tugas agen, dengan jendela konteks 1 juta token. Meta juga mulai nawarin model-modelnya lewat API sekarang, dan Muse Spark 1.1 harganya relatif lebih murah dibanding para pesaingnya.
- **[Apple gugat OpenAI](https://apnews.com/article/apple-openai-lawsuit-trade-secrets-theft-6fff8833f5889d86406b89a02dd8fb16)** dan dua mantan pegawai atas tuduhan pencurian rahasia dagang buat perangkat keras AI mereka yang akan datang. Apple bilang kandidat diminta berbagi info rahasia dan bawa komponen fisik ke wawancara; OpenAI bilang mereka nggak tertarik sama rahasia orang lain dan sedang meninjau kasusnya.
- **[Notion Ship OS](https://www.notion.com/product/ship-os)** menjalankan pengembangan produk dari umpan balik pelanggan sampai PR yang digabung, semuanya dalam satu ruang kerja. Agen-agen melakukan triase, meneruskan, dan merangkum pekerjaan, sementara manusia yang membuat keputusan, pakai dokumen dan database Notion yang sudah ada.

#### Feed Saya

- [Masa depan yang layak dibangun itu manusiawi](https://thinkingmachines.ai/blog/the-future-worth-building-is-human/). Misi baru dari Thinking Machines yang mengajukan perlunya banyak AI yang dibentuk oleh pengetahuan lokal.
- [Tend](https://x.com/every/status/2075619608325922989). Open-source loop ChatGPT Work untuk kotak masuk, rekrutmen, atau dukungan yang belajar dari persetujuan kamu.
- [v0 Design Systems 2.0](https://x.com/v0/status/2075589636227735902). Impor komponen, Figma, dan Storybook supaya aplikasi yang dihasilkan pakai sistem desain kamu yang sebenarnya.
- [NameThat](https://namethatui.com/). Kamus visual buat pola UI yang bisa kamu lihat tapi nggak tahu cara jelasin ke agen.
- [OptionAFK](https://optionafk.com/). Toolkit dikte dan transkripsi privat dan cepat yang bisa dipakai agen kamu.
- [shadcn/typeset](https://x.com/shadcn/status/2075600582518124657). Satu file CSS yang bisa diedit untuk styling Markdown di blog, docs, dan chat streaming.
- [Inference AutoTune](https://x.com/samhogan/status/2076044602554159240). Klaim bisa mendistilasi model frontier jadi model spesialis 1-30B milikmu sendiri dalam waktu sekitar 2 jam dengan biaya di bawah $250.
- [Cloud Run sandboxes](https://x.com/steren/status/2075248370587697213). Komputer terisolasi buat agen dari Google Cloud.
- [Hot takes on AI memory](https://x.com/samzliu/status/2075737137341940098). Kenapa retrieval dan konteks yang lebih panjang nggak bakal menyelesaikan masalah memori di level perusahaan.
- [Pabrik software yang beneran jalan](https://x.com/piersonmarks/status/2075361336381555096). Agen terjadwal bikin issue di Linear; sebuah label ngirim Claude buat memperbaikinya. ([Apa itu software factory?](https://x.com/chamath/status/2075514068064944593))
- [Kendalikan ide, bukan kode](https://antirez.com/news/169). Agen jago ngoding lokal; manusia mesti pegang desain, pengujian, dan arah.
- [Pemenang terbesar AI mungkin marginnya paling tipis](https://x.com/dkfromdk/status/2075696599242821979). Agen bisa motong biaya koordinasi di bisnis fisik.
- [Paradoks informasi terbalik](https://x.com/satyanadella/status/2076323181154230284). Satya Nadella berpendapat perusahaan harus memiliki koreksi dan umpan balik yang bikin AI berguna.

---

*Terjemahan internal, bukan untuk diterbitkan ulang. Naskah asli: [How to use GPT-5.6](https://www.bensbites.com/p/how-to-use-gpt-56), Ben's Bites, 14 Juli 2026. Blok sponsor, ajakan berlangganan, dan bagian penutup tidak ikut diterjemahkan.*
