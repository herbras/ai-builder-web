---
sumber_berkas: "2026-06-16-bye-bye-fable.md"
judul: "Selamat tinggal, Fable"
judul_asli: "Bye bye Fable"
sumber: "Ben's Bites"
tautan: "https://www.bensbites.com/p/bye-bye-fable"
terbit: 2026-06-16
diterjemahkan: 2026-08-03
status: selesai
---

# Selamat tinggal, Fable

Halo semuanya,

Fable pindah dari "model terbaik yang baru" ke "nggak tersedia" cuma dalam waktu sekitar 3 hari.

Anthropic meluncurkan [Claude Fable 5](https://www.anthropic.com/news/claude-fable-5-mythos-5) tanggal 9 Juni. Fable itu model sekelas Mythos buat pemakaian umum, bedanya dia dipagari. Mythos sendiri model baru Anthropic yang cuma dibuka buat perusahaan terpilih, alasannya dia berisiko buat keamanan siber.

Terus tanggal 12 Juni, Anthropic ngumumin pemerintah Amerika ketakutan gara-gara satu jailbreak yang ditemukan Fable. Anthropic sendiri bilang model lain kayak GPT-5.5 juga bisa nemu yang sama. Pemerintah Amerika [menangguhkan akses ke Fable 5](https://www.anthropic.com/news/fable-mythos-access) dan Mythos 5 buat semua warga negara asing, di dalam maupun di luar Amerika, termasuk karyawan asing Anthropic sendiri.

Jawaban Anthropic kira-kira begini. Kami nggak bisa ngelakuin itu dengan rapi, jadi kami matiin buat semua orang.

Layak dibaca:

- [Sudut pandang pemerintah](https://x.com/DavidSacks/status/2065853007619588171), lewat David Sacks.
- [Tulisan Armin, "Americans only"](https://lucumr.pocoo.org/2026/6/13/americans-only/). Kalau sebuah model katanya terlalu berbahaya, kenapa batasnya kewarganegaraan?
- Anthropic lagi [kehilangan mandat langit](https://x.com/haridigresses/status/2065574450183963134).

Tapi bagian ini yang paling saya suka, dari tulisan shadcn.

> anggap kecerdasan itu pinjaman. Pakai model terbaik selagi kamu masih punya, buat bikin rencana, spesifikasi, dan catatan implementasi yang tahan lama, terus eksekusinya belakangan pakai sesuatu yang lebih murah atau yang kamu kendalikan sendiri. [shadcn](https://x.com/shadcn/status/2065826989769163068)

Ulasan Simon juga layak dibaca. Dia mendeskripsikan Fable sebagai [proaktif tanpa henti](https://x.com/simonw/status/2065216774992515342).

Ya udah. Selamat tinggal, Fable, kayaknya.

## Berita utama

**[Software Factory](https://x.com/matanSF/status/2066578088184680920)**. [Factory 2.0](https://x.com/FactoryAI/status/2066588050617249904) resmi keluar, dan belakangan orang rame banget ngomongin soal membangun 'pabrik software'. Maksudnya bikin mesin yang bikin mesin, atau lebih sederhananya, nyiapin sistem, infrastruktur, dan alur kerja buat memproduksi software pakai agen. Co-founder Factory, [Matan, mampir ke 20VC](https://www.youtube.com/watch?v=lgo_QbgV198), enak ditonton.

**[Ramp SWE-Bench](https://labs.ramp.com/swebench)**, benchmark coding yang disusun dari masalah rekayasa beneran di dalam Ramp. Urutannya Fable 5 di atas GPT-5.5, yang setara Opus 4.7, yang di atas Opus 4.8. Cuma tiap kenaikan performa dibayar dengan biaya 1,5 kali lipat.

**Vercel punya tool baru, [drop.new](https://drop.new)**. Kamu tinggal unggah satu folder, satu zip, atau satu berkas, terus dia nge-deploy itu jadi situs atau aplikasi. Jelas banget ini cara buat ngelewatin GitHub.

OpenAI sekarang ngebolehin kamu nabung **[reset batas pemakaian Codex](https://x.com/OpenAI/status/2065225362544726371)**. Tabungannya bisa kamu pakai kapan aja dalam 30 hari ke depan.

The Information baru ngabarin **[DeepSeek menggalang $7,4 miliar](https://www.theinformation.com/articles/deepseek-closes-record-7-billion-plus-funding-unusual-deal-structure)**, dengan valuasi lebih dari $50 miliar. Ini putaran pendanaan pertama mereka, dan CEO-nya sendiri yang nulis cek terbesar, sekitar 40 persen dari total.

## Feed saya

- [Extend CLI](https://github.com/extend-hq/extend-cli) buat ngasih agenmu kemampuan mengurai dan mengekstrak satu korpus dokumen utuh.
- [Efecto](https://efecto.app/), tool desain yang dalamnya kode, jadi agen bisa pakai kanvas yang sama kayak kamu.
- [Ekstensi Chrome punya Figma](https://chromewebstore.google.com/detail/figma/fkmaohpngenfoccdgceedjkfhkdcohmg?pli=1) sekarang bikin kamu bisa salin-tempel situs jadi layer Figma yang masih bisa disunting.
- Panduan menguasai [Codex di HP](https://x.com/Dimillian/status/2066082395107758564) buat kerjaan rekayasamu.
- Nyebut diri sendiri "[founder non-teknis](https://x.com/paulg/status/2066145325056680089)" itu kesalahan.
- Bikin ["organisasi" berisi satu manusia dan 10.000 agen](https://x.com/leerob/status/2065469795529588940) jalan, pakai sistem agen rekursif.
- [Fusion API dari OpenRouter](https://openrouter.ai/docs/guides/features/plugins/fusion), beberapa model ngerjain tugasmu bareng-bareng, terus ada model juri yang mutusin jawaban akhirnya.
- Cara saya [kerja bareng agen coding](https://www.youtube.com/watch?v=DPgJjRdQWrg) ala orang gua.
- [React security doctor](https://github.com/millionco/react-doctor) buat nambal celah keamanan di aplikasi React kamu.
- [Sonic-3.5 dan Ink-2](https://www.cartesia.ai/launch), model text to speech dan speech to text baru dari Cartesia.
- [Frontier tanpa lingkungan yang menopangnya itu nggak stabil](https://x.com/satyanadella/status/2066182223213293753), kata Satya Nadella.
- [Castform](https://castform.com/blog/beta-launch/), bawa datamu terus latih model sumber terbuka di atasnya tanpa pusing mikirin cara bikin GPU-nya jalan.
- [Kemungkinan begini cara Fable dibangun](https://x.com/Rafa_Schwinger/status/2066230802439180447).

---

*Terjemahan internal, bukan untuk diterbitkan ulang. Naskah asli: [Bye bye Fable](https://www.bensbites.com/p/bye-bye-fable), Ben's Bites, 16 Juni 2026. Blok sponsor, ajakan berlangganan, dan bagian penutup tidak ikut diterjemahkan. Satu butir bertanda sponsor di berita utama (Runpod) juga dilewati.*
