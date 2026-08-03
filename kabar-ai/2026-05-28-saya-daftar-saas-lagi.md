---
sumber_berkas: "2026-05-28-i-signed-up-for-another-saas.md"
judul: "Saya daftar SaaS lagi"
judul_asli: "I signed up for another SaaS"
sumber: "Ben's Bites"
tautan: "https://www.bensbites.com/p/i-signed-up-for-another-saas"
terbit: 2026-05-28
diterjemahkan: 2026-08-03
status: selesai
---

# Saya daftar SaaS lagi

Halo semuanya,

"SaaS kayaknya udah mati", kata saya, hari Selasa.

Baru aja daftar satu tool SaaS lagi, kata saya, kemarin.

Saya lagi ngotot bikin komponen interaktif buat kursus atau manual rujukan yang lagi saya garap. Biar kamu sebagai pengguna bisa *ngerasain* konsepnya, biar lebih gampang paham.

Saya udah nyoba banyak banget model, tool, dan cara buat ngembangin gaya komponen saya sendiri yang enak dilihat dan pas rasanya. Dan kayaknya akhirnya ketemu…

Saya nge-tweet keluhan saya, terus Pietro, yang saya temui di Dev Day OpenAI tahun lalu, ngingetin buat nyoba Magic Path. Kamu bisa punya beberapa agen sekaligus yang bikin aset desain, komponen, animasi, apa pun, di satu kanvas besar bareng-bareng.

Saya coba dulu di satu eksperimen iseng, dan dia bikin beberapa komponen bergaya mekanis yang keren banget.

Jadi sekarang saya punya alur kerja dan tool beneran buat bikin semua komponen yang saya incar. Saya bisa main-main sama gaya yang beda-beda dan ngoprek bagian kecilnya. Tombolnya, kotak input prompt-nya, dan seterusnya.

![Eksperimen awal beberapa gaya komponen di kanvas Magic Path](https://substackcdn.com/image/fetch/$s_!cEmL!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fbb7aecd7-325c-49ce-913d-ebd360c5ff7a_1071x1003.png)

*eksperimen awal buat gaya yang berbeda-beda*

Ya gitu deh, jatah paket gratis Magic Path saya habisin dengan cepat, terus langsung daftar paket pro 😬.

## Berita utama

**[Claude Code sekarang punya plugin keamanan](https://claude.com/plugins/security-guidance)** yang meriksa kode sambil Claude nulis, terus ngasih peringatan waktu dia nemu pola berisiko yang umum. Misalnya eksekusi perintah yang nggak aman, penanganan HTML yang rawan, atau kode Python yang berbahaya.

**[DeepSWE](https://deepswe.datacurve.ai/)** nguji agen di 113 tugas orisinal berjangka panjang, tersebar di 91 repo aktif dan lima bahasa. Prompt-nya lebih pendek dari SWE-bench Pro, tapi perbaikannya jauh lebih besar. Rata-rata 668 baris di tujuh berkas. Papan peringkat saat ini, GPT-5.5 di 70 persen, GPT-5.4 di 56 persen, Claude Opus 4.7 di 54 persen, dan Claude Sonnet 4.6 di 32 persen.

Dari kursi dewan pindah ke **[membangun Software Factory](https://x.com/maddiehfaulkner/status/2059356186135458227)**. Ini jarang kejadian, tapi belakangan saya lihat beberapa kali. Investor di satu perusahaan hengkang buat gabung ke perusahaan yang mereka danai sendiri. Madison gabung ke Factory itu sinyal besar sekaligus tambahan bagus buat timnya. Kalau kamu inget, saya juga investor di Factory dan sempat gabung tahun lalu, cuma saya keluar awal tahun ini gara-gara pasukan anak kecil di rumah nyita hidup saya, dan waktu buat kerjaan *beneran* makin tipis. Tiga anak di bawah tiga tahun itu masih KERJA BERAT banget 😅.

## Feed saya

- [Software after software](https://x.com/thorstenball/status/2059304318055150066?s=20), bacaan yang bagus banget, saya rekomendasiin. Thorsten ngurus harness coding bernama Amp dan pendapatnya soal bidang ini selalu bagus.
- [Clanker](https://lucumr.pocoo.org/2026/5/26/clankers/), sebuah kata buat si mesin.
- [Mainframe](https://mainframe.app/) buat ngubah kerjaan yang diselesaikan agenmu jadi video rekap pendek buat timmu.
- [Granite](https://www.producthunt.com/products/granite), dokumen jangka panjang buat semua berkasmu. Lempar aja ke situ tanpa perlu tag atau folder, terus nanti cari pakai bahasa sehari-hari.
- [Surya OCR 2](https://huggingface.co/datalab-to/surya-ocr-2), model OCR dan dokumen berukuran 650 juta parameter.
- [Trik Claude Code](https://x.com/trq212/status/2059363113963540788) buat tugas non-teknis. Taruh sekumpulan berkas di satu folder, terus bilang ke Claude Code bahwa dia boleh nulis skrip dan bikin HTML.
- Ramp makai 10.000 agen keamanan bikinan sendiri buat [nemuin, memvalidasi, dan nambal hampir 100 masalah keamanan](https://engineering.ramp.com/post/100-vulnerabilities-patched-with-0-humans) dalam enam hari, dengan manusia yang ngulas PR-nya sebelum merge.
- [Slippery Slope](https://x.com/MaxBrodeurUrbas/status/2059736090937081980). Gampang banget ngebiarin agen nyempil di antara seseorang dan keahliannya.
- [Supermemory](https://supermemory.ai/), balok-balok penyusun buat nambahin konteks ke agenmu.
- [Cursor melatih Composer 2.5](https://x.com/sonyatweetybird/status/2059323965219491937) dengan ngejalanin RL di dalam harness Cursor yang asli.
- [Polar](https://x.com/billxbf/status/2059323616009838703) buat nyetel model dengan harness agenmu sebagai lingkungan latihannya, tanpa perlu ngubah kode.
- [Parse 2.0](https://www.extend.ai/resources/parse-2-and-realdocbench-launch), API penguraian dokumen paling akurat sedunia.
- OpenAI lagi [nyedot banyak banget pembangun berbakat](https://repoprompt.com/blog/repo-prompt-next-chapter/), yang terbaru Eric, pembuat RepoPrompt. Tangkapan bagus buat OAI, dan selamat buat Eric 😊
- [Skill auto-review](https://github.com/openclaw/agent-skills/blob/main/skills/autoreview/SKILL.md) buat agenmu, dari Peter Steinberger si tukang rilis.
- [howtoeval](https://www.howtoeval.com/), panduan tanpa omong kosong buat nge-eval agen AI.

---

*Terjemahan internal, bukan untuk diterbitkan ulang. Naskah asli: [I signed up for another SaaS](https://www.bensbites.com/p/i-signed-up-for-another-saas), Ben's Bites, 28 Mei 2026. Blok sponsor, ajakan berlangganan, dan bagian penutup tidak ikut diterjemahkan.*
