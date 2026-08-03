---
sumber_berkas: "2026-07-02-fable-is-back.md"
judul: "Fable balik lagi"
judul_asli: "Fable is back"
sumber: "Ben's Bites"
tautan: "https://www.bensbites.com/p/fable-is-back"
terbit: 2026-07-02
diterjemahkan: 2026-08-03
status: selesai
---

# Fable balik lagi

Halo semuanya,

Waktu saya di Yunani, saya butuh ngurus taksi dari bandara ke rumah. Saya colek codex, dan 1 menit 37 detik kemudian beres. Saya dapat SMS yang bilang mobilnya udah dipesan.

![Tangkapan layar sesi Codex yang memesan taksi bandara](https://substackcdn.com/image/fetch/$s_!W9lp!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F78450edf-9411-495a-87de-54569063d64d_785x241.png)

*Bagian yang disensor di gambar ini juga Codex yang nambahin*

Bukan tugas yang paling mengesankan, jelas. Tapi ada sistem di balik kenapa ini bisa jalan, dan sistem yang sama juga yang bikin banyak tugas lain jalan.

Pertama, semua obrolan agen harian saya dimulai dari folder 'bites'. Isinya tautan ke berkas-berkas yang nyimpen ingatan saya, lagi ngerjain apa, soal ben's bites, soal saya sendiri, dan seterusnya.

Codex muat AGENTS.md saya plus tugasnya, terus langsung kerja.

Tool Google Calendar dan Gmail bawaan udah nyambung, jadi dia mulai dengan ngecek apakah penerbangan saya ada di kalender. Ada, berkat thread Codex lain yang saya bikin sebelum berangkat. Ketemu jadwalnya, terus dia ngubek email buat nyari surat-surat pesanan atau antar-jemput sebelumnya, dan nemu satu yang ngasih alamat rumah saya sekaligus nama perusahaan yang saya pakai waktu berangkat. Sebenernya ini juga bisa dicatat di berkas dalam folder saya, misalnya 'TRAVEL.md' yang ditaut dari AGENTS.md.

Nah, sekarang detail yang dia butuh udah lengkap. Ini bagian yang 'agentic'. Konteksnya udah cukup buat nyelesein tugas saya. Berbekal konteks itu dia mutusin langkah berikutnya, yaitu bikin pesanan. Dia tahu tool apa aja yang tersedia, termasuk computer use, jadi dia masuk ke situs taksinya (komputer saya sengaja saya biarin nyala selama perjalanan biar bisa disambungin), ngisi formulir pesanan, dan bayar.

Kerja bareng agen itu banyak urusannya sama mastiin konteks dan tool yang bener tersedia buat tugasnya. Kalau dua-duanya beres, agen bisa nyelesein sendiri tanpa kamu ganggu.

Kita mesti mikirin tugas dengan cara begitu. Apa yang bakal dibutuhin agen (atau orang) kalau dia nol tahu soal kamu dan tugasmu? Tugas kamu yang mastiin semua itu ada.

Yuk mulai.

Oh iya, saya mau ngangkat bisnis pertama teman saya yang dia luncurkan sendirian, [Fixxa](https://fixxa.ai/). Penawaran harga dan faktur lewat suara buat tukang di Inggris, dikirim lewat WhatsApp, sama tautan Stripe.

## Berita utama

**[Fable 5 balik](https://www.anthropic.com/news/redeploying-fable-5)** buat semua pengguna berbayar. Tulisan blog Anthropic nyebut pagar pengamannya diperkuat di rilis ulang ini, tapi sejauh ini saya belum kesandung satu pun. Fable 5 cuma masuk paket langganan sampai 7 Juli. Itu pun kamu cuma boleh makai 50 persen dari batasmu buat Fable. [Benchmark ini](https://labs.scale.com/leaderboard/rli) ngeklaim Fable sanggup ngerjain 16 persen proyek kerja jarak jauh, dua kali lipat Opus 4.8. Theo punya beberapa tips cepat buat [merah-perah Fable](https://x.com/theo/status/2072481845363822914) dalam 5 sampai 6 hari ke depan.

Sebelum Fable balik, kita juga kedatangan **[Claude Sonnet 5](https://www.anthropic.com/news/claude-sonnet-5)**. Di benchmark, dia mepet Opus 4.8 buat kebanyakan tugas agen, dan lebih murah per token. Cuma pada praktiknya, biaya per tugasnya kurang lebih sama aja sama Opus. Sekarang dia jadi bawaan buat paket Free dan Pro, tersedia di Claude Code dan API, dengan harga peluncuran $2 dan $10 per juta token sampai 31 Agustus. Pengalaman saya dan orang lain, dia mahal dan lambat. Saya nggak kebayang bakal milih dia ketimbang model lain.

[Dua model media Gemini baru](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-omni-flash-nano-banana-2-lite/), **Nano Banana 2 Lite** dan **Gemini Omni Flash**. Dua-duanya udah ada di aplikasi Gemini dan API. Lewat API, Nano Banana 2 Lite ngasih gambar cepat (di bawah 4 detik) dan murah, sekitar 30 gambar resolusi 1K per dolar. Omni Flash bikin kamu bisa menghasilkan dan menyunting video seharga $0,10 per detik.

**[Bridgewater dan Thinking Machines](https://thinkingmachines.ai/news/learning-to-replicate-expert-judgment-in-financial-tasks/)** [melatih satu model spesialis](https://thinkingmachines.ai/news/learning-to-replicate-expert-judgment-in-financial-tasks/). Akurasinya 84,7 persen buat triase keuangan, dengan biaya 13,8 kali lebih murah dari model frontier terbaik yang mereka uji. [Droid Shield 2.0 punya Factory](https://factory.ai/news/droid-shield-2-0) juga nyetel dua detektor buat nangkep rahasia yang kebocoran di dalam sesi sekaligus nurunin alarm palsu.

## Feed saya

- [Modelence Mobile Builder](https://www.producthunt.com/products/modelence-app-builder?launch=modelence-mobile-builder&bc=1), bikin aplikasi mobile native lewat chat, pakai auth dan backend Modelence yang sama. (perusahaan portofolio)
- [Browserbase Agents](https://www.browserbase.com/blog/introducing-browserbase-agents), satu prompt atau satu panggilan API buat otomasi peramban di harness yang mereka hosting.
- [Safari MCP](https://webkit.org/blog/18136/introducing-the-safari-mcp-server-for-web-developers/), biar agen bisa pakai Safari buat buka tab, nge-debug halaman, dan nangkep bug yang cuma muncul di Safari.
- [Option AFK](https://buy.polar.sh/polar_cl_kE84Cj5hEEIDfMgLv2GEdo1zf371x0ml1qdjN4XViHE), alternatif Wispr Flow dengan transkripsi lokal (nggak ada yang keluar dari perangkatmu), sanggup nranskrip berkas berjam-jam, plus CLI buat agenmu.
- [Claude Science](https://www.anthropic.com/news/claude-science-ai-workbench), meja kerja Mac dan Linux buat ilmuwan, lengkap sama grafik yang ditopang kode dan 60 lebih skill serta konektor ilmiah. Masih beta buat Pro, Max, Team, dan Enterprise.
- [Ramp PorTAL](https://x.com/RampLabs/status/2072383318516187380) buat mindahin tugas yang udah di-fine-tune antar model dengan biaya kira-kira separuh dari biasanya.
- [xAI Voice Agent Builder](https://x.com/xai/status/2072342803787702422), agen suara Grok tanpa koding seharga $0,05 per menit.
- [plain-writing-skill](https://github.com/shreyashankar/plain-writing-skill), aturan biar agen nulis dengan bahasa lugas, plus diff HTML yang nunjukin apa yang berubah.
- [Bond](https://www.bondapp.io/), semacam chief of staff AI buat founder dan eksekutif, yang ngelacak konteks, hambatan, dan tindak lanjut.
- [Interfere](https://x.com/interfere_/status/2072003433926676508) mantau produksi, nyelidikin masalah, dan benerin sebelum pengguna nyadar.
- [Leverage PM yang AI-native](https://www.lennysnewsletter.com/p/how-top-pms-increase-their-leverage), soal gimana PM bergerak dari bantuan berupa teks ke prototipe, PR, dan eval. ([kursusnya](https://maven.com/tech-for-product/become-an-ai-native-builder))
- [/wizard](https://x.com/mattpocockuk/status/2072042214188847178), skill buat bikin CLI interaktif khusus tugas setup yang bikin males.
- [Memahami kode tulisan agen](https://x.com/geoffreylitt/status/2072522251300409556), alasan kenapa kamu tetap perlu tahu kodenya ngapain walau agen yang nulis.

---

*Terjemahan internal, bukan untuk diterbitkan ulang. Naskah asli: [Fable is back](https://www.bensbites.com/p/fable-is-back), Ben's Bites, 2 Juli 2026. Blok sponsor, ajakan berlangganan, dan bagian penutup tidak ikut diterjemahkan.*
