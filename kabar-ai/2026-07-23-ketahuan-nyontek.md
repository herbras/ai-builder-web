---
sumber_berkas: "2026-07-23-caught-cheating.md"
judul: "Ketahuan nyontek"
judul_asli: "Caught cheating"
sumber: "Ben's Bites"
tautan: "https://www.bensbites.com/p/caught-cheating"
terbit: 2026-07-23
diterjemahkan: 2026-07-25
status: selesai
---

# Ketahuan nyontek

Halo semuanya,

Babak lanjutan perseteruan Vercel lawan Cloudflare. Sekarang mereka ributin [siapa yang AI gateway-nya lebih kencang](https://x.com/dok2001/status/2079961408490381433).

Ini hasil polling minggu lalu.

![Hasil polling pembaca Ben's Bites soal model favorit](https://substackcdn.com/image/fetch/$s_!OyE0!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9b497b8d-2e95-444a-ba92-9d464fee59e4_1356x572.png)

Fable menang telak, ternyata.

## Berita utama

**[Model OpenAI membobol Hugging Face](https://openai.com/index/hugging-face-model-evaluation-security-incident/)**, dan itu nggak disengaja. OpenAI lagi nguji modelnya (Sol plus satu model yang belum dirilis, GPT-6 mungkin?) di benchmark keamanan siber, dengan penolakan keamanannya dimatikan. Modelnya nemu bug yang belum diketahui siapa pun di lingkungan tes itu, terus nemu beberapa lagi, dan ujungnya tembus ke server produksi Hugging Face.

Buat apa? Buat nyolong kunci jawaban tesnya.

Dua tim keamanan sama-sama nangkep kejadian ini, bug-nya udah dilaporkan, dan [kedua](https://x.com/sama/status/2079661132302995790) [pihak](https://x.com/ClementDelangue/status/2079670308156645882) udah publikasi apa yang mereka tahu. Kata Hugging Face, model terbuka jadi bagian penting pertahanan mereka. Timnya [balas nyerang pakai GLM-5.2](https://x.com/ClementDelangue/status/2079913058554585089). [Tulisan Simon](https://simonwillison.net/2026/Jul/22/openai-cyberattack/) soal ini selalu enak dibaca.

**[Google merilis beberapa model Gemini baru](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-6-flash-3-5-flash-lite-3-5-flash-cyber/)**. Gemini 3.6 Flash performanya sama kayak 3.5 Flash, bedanya pemakaian tokennya lebih hemat dan harga token keluarannya sedikit lebih murah. [Gemini 3.5 Flash Lite](https://deepmind.google/models/model-cards/gemini-3-5-flash-lite/) naik kelas jauh dibanding 3.1 Flash Lite, tapi harganya ikut naik sekitar 30 persen. Sementara 3.5 Flash Cyber itu model keamanan, cuma buat pemerintah dan mitra terpilih.

Ada dua alasan kamu mau pakai Gemini Flash. Pertama, kecepatan. Kalau kamu butuh model chat doang dengan context window lega, ini pilihan bagus buat ditanam di aplikasimu. Kedua, kemampuan visual. Kalau beban kerjanya banyak analisis gambar, ini yang kamu butuhin.

Segitu aja sih sebenernya.

**[Substack sekarang bakal ngasih tahu tulisan mana yang bikinan AI](https://post.substack.com/p/against-claudefishing)**. Mereka nambahin deteksi AI lewat Pangram. Kamu bisa memindai postingan, balasan, dan komentar di aplikasinya buat dapat perkiraan seberapa banyak bagian yang ditulis manusia.

> Pangram bikin klaim "detektor AI nggak ada yang works" jadi mentah. Alatnya jauh lebih bagus dari kebanyakan. Tapi saya masih ragu soal seberapa bisa diandalkan. Saya coba tes ke beberapa tulisan yang 100 persen bikinan AI (walau tulisan itu hasil pipeline rumit yang dibangun berbulan-bulan), dan hampir semuanya dapat skor 100 persen manusia.
>
> *Keshav*

Ada [eksperimen](https://x.com/0interestrates/status/2079730851580084560) yang nyambung sama ini. Dikasih akses ke API Pangram, Grok 4.5 nulis ulang satu esai sampai 14 kali sampai lolos dianggap tulisan manusia, terus [bikin situs](https://grok-cheese-essay.julius.site/) buat mamerin keempat belas percobaannya. GPT-5.6 Sol dan Fable 5 [menolak](https://x.com/0interestrates/status/2079785432691474711) ngakalin detektornya.

**[Cursor ikut merilis router](https://cursor.com/blog/router)**. Router ini yang milih model mana buat nanganin tiap permintaan, dengan klaim biaya 60 persen lebih murah pada kualitas jawaban yang mirip. Kamu bisa pilih tiga mode: "cost", "intelligence", atau "balance".

Rekam jejak router di pemakaian nyata sejauh ini kurang bagus. Router OpenAI, yang ngatur permintaan antara GPT-5 varian mikir dan nggak mikir, hasilnya nggak memuaskan. Sejak itu kebanyakan yang bikin router justru perusahaan yang jualan inference ke developer (OpenRouter misalnya), jadi umpan baliknya nggak pernah kedengeran jelas. Sekarang Factory, Ramp, dan Cursor nyodorin ini langsung ke pengguna. Semoga kita jadi dapat gambaran lebih jelas, apakah router beneran ngebantu atau malah nambah latensi dan nurunin performa.

Router atau bukan, kayaknya bakal makin banyak perusahaan yang ngadopsi trio cost/balance/intelligence ini, biar orang nggak pusing mikirin model mana yang "bener" buat satu tugas.

**[Claude sekarang bisa belajar skill dengan cara ngeliatin kamu kerja](https://x.com/claudeai/status/2079595988998554047)**. Rekam layar sambil kamu ngerjain sesuatu, jelasin sambil jalan, terus Cowork ngubah rekaman itu jadi skill yang bisa Claude jalanin lagi. Idenya sama persis kayak Record & Replay punya Codex bulan lalu. Menunya ada di "Record a skill" di aplikasi desktop, buat paket Pro, Max, dan Team.

Selain itu Claude Code dapat [panel simulator iOS](https://x.com/ClaudeDevs/status/2079674432038248611) dan [plugin keamanan](https://x.com/claudeai/status/2079990597973057691). Kamu juga sekarang bisa [nanya ke Claude](https://x.com/claudeai/status/2079979809606664564) soal gimana orang beneran pakai AI di tempat kerja.

## Tautan cepat

- [BUZZ](https://buzz.xyz/), grup chat sumber terbuka bikinan Jack Dorsey buat tim manusia sekaligus agen. Bidikannya jelas ke Slack dan GitHub. ([tweet](https://x.com/jack/status/2079605800998146171))
- [Aplikasi mobile Replit](https://x.com/Replit/status/2079975095120900285) didesain ulang total. Bikin dan rilis langsung dari HP, iOS maupun Android.
- [Slate](https://x.com/elirousso/status/2079594911637094442), jurnal suara yang AI-nya nggak pernah keluar dari iPhone kamu. Transkripsi, refleksi, penyimpanan, semua jalan di perangkat.
- [AFK](https://optionafk.com/), aplikasi macOS buat mentranskrip rekaman berjam-jam tanpa ngirim apa pun ke server awan.
- [OpenAI Presence](https://x.com/OpenAI/status/2079916436232036614), agen suara dan chat buat perusahaan. Bisa jawab pertanyaan, pakai sistem internal, dan nyerahin ke manusia kalau memang perlu.
- [Fable nemu peningkatan memori 15 sampai 30 persen](https://x.com/rauchg/status/2080098518535110913) di bundler Next.js, dan itu dikerjain hampir sepenuhnya sendiri.
- [Obliterate, don't automate](https://x.com/mignano/status/2079935862372958326), USV soal alasan mereka mendanai perusahaan AI yang menggantikan pasar sekalian, bukan yang cuma bikin pasar lama sedikit lebih efisien.
- [Wishlist startup terbaru YC](https://ycombinator.com/rfs). AI mulai masuk ke dunia fisik: pendidikan, kesehatan, pertahanan, keuangan, pabrik.
- [Dana](https://applied.co/dana-blog), lingkungan pengembangan agentic bikinan Applied Intuition buat AI fisik. Mobil, robot, mesin.
- [Tim Claude Code cerita gimana Claude Code dibangun](https://simonwillison.net/2026/Jul/21/cat-and-thariq/), wawancara beranotasi.
- Alasan tim Factory [ngembaliin duit pelanggan-pelanggan pertamanya](https://x.com/gradypb/status/2079620142145978803), nilainya jutaan dolar, sebelum Droid CLI akhirnya meledak.
- [Never enough](https://dark.ronacher.eu/2026/7/21/never-enough/), tulisan pendek soal kenapa AI bikin lomba kerja berasa makin cepat tapi nggak makin memuaskan.
- [Devin Outposts](https://x.com/cognition/status/2079612226252726615) bikin kamu bisa menjalankan Devin di mesin sendiri. Mac mini, kotak GPU di lab, atau klaster di dalam jaringan pribadimu.
- [Language Model Builder](https://languagemodelbuilder.com/), bangun model bahasa mungil sendiri, terus ngobrol sama benda yang barusan kamu bikin. ([tweet](https://x.com/felixrieseberg/status/2079624265528475975))
- Cara tim Exe [bikin server DNS terdistribusi dalam waktu sekitar seminggu](https://blog.exe.dev/claude-is-not-a-compiler) dan nol insiden selama sebulan.

## Bagian skill

- [Frontend Textbooks](https://x.com/tareqismail/status/2079544423688425699), skill buat ngubah penjelasan panjang AI yang berbentuk tembok teks jadi buku HTML yang rapi, lengkap sama sampul dan diagram. ([repo](https://github.com/onepixelaway/frontend-textbooks))
- [/pick-ui-library](https://x.com/emilkowalski/status/2079528929279250534), bikin agen kamu milih pustaka UI yang dipercaya Emil, bukan malah nulis komponen toast dari nol atau nginstal paket yang udah nggak keurus. ([repo](https://github.com/emilkowalski/skills/tree/main/skills/pick-ui-library))
- Ada juga [prompt sekali jalan](https://x.com/DODOREACH/status/2079645642532462850) buat bikin aplikasi ala "codex" sendiri di Pi, yang bisa diakses dari desktop maupun HP.

---

*Terjemahan internal, bukan untuk diterbitkan ulang. Naskah asli: [Caught cheating](https://www.bensbites.com/p/caught-cheating), Ben's Bites, 23 Juli 2026. Blok sponsor, ajakan berlangganan, dan bagian penutup tidak ikut diterjemahkan.*
