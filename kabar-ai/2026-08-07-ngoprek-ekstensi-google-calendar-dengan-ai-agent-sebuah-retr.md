---
sumber_berkas: "2026-08-07-ben-s-session.md"
judul: "Ngoprek Ekstensi Google Calendar dengan AI Agent: Sebuah Retrospeksi"
judul_asli: "Ben's session"
sumber: "Ben's Bites"
tautan: "https://www.bensbites.com/p/bens-session"
terbit: 2026-08-07
diterjemahkan: 2026-08-09
status: selesai
---

# Ngoprek Ekstensi Google Calendar dengan AI Agent: Sebuah Retrospeksi

Halo lagi :)

Saya lagi coba hal baru nih. Email ini bakal nunjukin salah satu sesi agen saya yang sebenarnya, sambil saya jelasin apa yang terjadi sepanjang prosesnya. Yang saya bikin atau tugas yang saya kerjain itu sendiri nggak penting. Tapi saya lagi ngeliat gimana caranya biar bisa pakai agen dengan lebih efektif.

Kamu mungkin bisa dapet satu dua pelajaran. Saya sendiri ngerasa ini ngebantu buat nguatin pemahaman saya.

Kasih komentar ya, gimana menurutmu? Membantu nggak? Ada yang kurang jelas? Pengen liat topik lain?

### Apa yang pengen saya lakuin

Saya lagi bikin tautan booking janji temu di Google Kalender, terus kesel karena nggak bisa langsung drag slot waktu di grid kalendernya. Harus ketik manual satu-satu tanggal dan rentang waktunya di form yang kaku. Saya pengen bikin sesuatu yang bisa langsung drag slot di tampilan mingguan, lalu form-nya otomatis keisi.

![](https://substackcdn.com/image/fetch/$s_!gjkK!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F50aea313-764c-496e-8d8f-a160441c7eb0_3164x1946.png)

*i could just get my agent to setup links using computer use, instead of an extension i use…*

Jadi saya buka ChatGPT (saya pakai mode Codex, tapi bisa juga di 'Work' atau Claude Cowork, dll). Saya pengen nyoba Luna di Max reasoning karena harganya udah dipotong 80% dan banyak yang bilang enak banget dipakainya.

![](https://substackcdn.com/image/fetch/$s_!zPv_!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F0932b992-b74a-474b-9aac-44ea40c95d61_4695x2200.png)

Saya akui, prompt-nya nggak bagus-bagus amat.

Tapi cukup ngasih pemahaman ke agen soal apa yang saya mau, jadi dia bisa eksplor opsi. Ditambah tangkapan layar, jadi dia tahu layar mana yang saya maksud.

Ini mulai 'agent loop'-nya. Agen mikir dulu mau ngapain (apa yang bisa dilakukan dengan Google Kalender), lalu bertindak pakai alat (kali ini, web search) buat ngumpulin konteks tentang cara ngerjain tugas saya.

Website yang dia baca sekarang masuk di context window. Saya nggak liat, jadi nggak tahu info apa yang dia dapet atau bener nggaknya. Semua teks yang dia baca sekarang ada di 'ingatan' dia.

> Bayangin, 20 website masuk. Bisa aja ada info yang salah atau kontradiktif yang bikin agen nyasar. Makanya orang rame ngomongin soal konteks. Penting banget, dan kamu maunya konteks itu isinya informasi terbaik yang bisa didapet.

![](https://substackcdn.com/image/fetch/$s_!mHJE!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa77e0483-66db-477c-b8e7-e78d705e026d_4640x3909.png)

Agen sering ngeloop berkali-kali buat satu tugas. Mereka emang dasarnya 'pekerja keras'. Makanya perlu diawasin.

Mereka terus ngeloop, ngumpulin konteks lebih banyak sampai punya cukup buat nyelesein tugas. Buat prompt 'hebat' saya, 55 detik dan 2 kali web search udah cukup.

![](https://substackcdn.com/image/fetch/$s_!FeYj!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fec3dc548-234a-4afe-b14c-1bbec33d8e19_4484x4772.png)

### Bikin aja

Agen balik dengan rencana mini. Saya cuma baca sekilas, kayak biasa (dan ini bikin rugi...).

Saya nggak ngeh satu poin yang ternyata bukan cara kerja ekstensi yang saya mau. Harusnya waktu otomatis kebikin di form begitu kamu drag tile, bukan klik manual buat sinkron.

Yang seharusnya saya lakuin adalah bolak-balik nanya gimana cara kerjanya, mungkin bikin mockup wireframe yang bisa saya kasih catatan masukan. Tapi nggak.

Saya cuma bilang, "bikin aja"...

![](https://substackcdn.com/image/fetch/$s_!Q3Jr!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F0054ad0b-e68f-406a-9301-938be647d845_4719x3261.png)

Dia ngeloop lagi, terus jadilah!

Ha, nggak juga.

Pikiran pertama saya:

1.  Harusnya saya nggak perlu masang sendiri
2.  Kalau belum dipasang, agen nggak mungkin udah ngetes langsung
3.  Kenapa cuma saya bilang 'bikin aja'!?

Agen punya alat yang bisa dia pakai pas ngeloop ngerjain tugas, khususnya Computer use dan Browser use. Dia bisa aja masang dan ngetes langsung di halaman kalender saya. Tapi nggak dilakuin, jadi saya tahu bakal ada masalah.

Saya pasang dan coba drag rentang waktu, tapi sinkronisasinya nggak jalan (kaget).

Yang seharusnya saya katakan tuh kayak gini: "bikin. pasang ekstensinya di Chrome, buka form booking Google Kalender, terus tes end-to-end. coba beberapa hari/minggu, gabungin pilihan, dan pastikan form-nya keisi dengan bener. iterasi dan tes terus sampai beneran jalan".

Itu bakal hemat waktu dan token...

Saya ngalamin eskalasi frustrasi.

-   Mulai dengan ngetik masalah yang saya temuin.
-   14 menit kemudian masih ada masalah. Saya pindah ke fase 2, curhat pakai suara dan tangkapan layar.
-   61 (!!) menit kemudian masih aja bermasalah. Lanjut ke fase 3: Saya rekam layar sambil ngomong, arahin kursor ke momen-momen bermasalah. Agen bisa nge-breakdown video frame demi frame dan transkrip buat nunjuk persis apa yang kamu omongin.

![](https://substackcdn.com/image/fetch/$s_!IuEC!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F011147d0-0c96-4e73-9df6-1c83774d2921_3156x1381.png)

Setiap giliran (bolak-balik) konteksnya makin penuh. Setelah masalah pertama saya kirim, agen mulai beneran pakai Chrome buat ngetes, syukurlah.

![](https://substackcdn.com/image/fetch/$s_!THi5!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F924745a9-0fef-4a65-973c-5b083d12c359_4048x3779.png)

Tapi dari cara mikirnya, dia nggak ngetes sepenuhnya karena nggak mau nimpa 'pekerjaan' saya, padahal halaman itu emang buat agen. Itu kunci buat ngetes apakah ini beneran jalan.

Jadi di percobaan kedua perbaikan, saya curhat pakai catatan suara dan tambahin screenshot. Kali ini saya tambahin hal-hal yang harus dicek dan tes yang harus dilakuin.

![](https://substackcdn.com/image/fetch/$s_!zade!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F4a38f656-c471-4628-9216-fe98c5b604b9_3474x3258.png)

Ini lapisan verifikasi yang dipertimbangin agen pas mikir tugasnya udah selesai. Semua tes (yang agen bikin sendiri) lolos tanpa masalah, artinya ekstensi jalan.

Pas ngasih tugas ke agen, kamu harus mikir kriteria apa yang bikin tugas ini 'selesai'. Buat website, mungkin semua konten udah terformat rapi dengan spasi, sesuai sistem desain, dan jalan di mobile. Buat kategorisasi email, mungkin semua email di inbox udah dikasih label dan dipindahin ke folder yang bener.

Verifikasi masih saya pelajarin terus, soalnya banyak tugas saya yang bukan kode.

Kalau soal kode, tugas development lebih gampang. Agen tinggal cek 'apa kode ini berhasil dijalankan' (alias kodenya jalan).

Kamu juga bisa minta agen buat bantu bikin kriteria verifikasi...

![](https://substackcdn.com/image/fetch/$s_!UPPI!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc2f89e7d-9d4f-45c7-97db-729ebe0f6155_2131x1079.png)

Agen ngeloop selama sejam (!!)... Harusnya saya sadar ada yang nggak beres, tapi saya pikir mungkin dia lagi teliti banget 😅.

Ternyata context window-nya kena limit tiga kali di giliran itu.

![](https://substackcdn.com/image/fetch/$s_!oiwi!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5b37e582-8d8e-4900-a800-2248d1be67b9_2343x897.png)

Saat context window penuh (~250k token), dia bakal ngeringkas semuanya, tapi beberapa hal tetap utuh kayak pesan kamu dan system prompt (instruksi yang udah tertanam di agen).

Dalam sejam itu, agen udah banyak ngetes dan nemuin hal-hal buat bantu ngetes ekstensi dengan benar. Tapi kemudian compaction ngehapus itu dari konteks, jadi dia harus belajar lagi dari awal, dan lagi.

Model yang lebih besar mungkin bisa bantu di sini, karena dia bisa lebih gampang ngenalin info mana yang penting disimpen pas compaction. Setiap agen punya cara berbeda ngeringkas konteks. Biasanya saya nggak terlalu mikirin, tapi ini contoh situasi yang bikin saya sadar harusnya bilang "pas ngetes, catat pendekatan dan pelajarannya" atau semacamnya, biar konteks berikutnya bisa ngambil.

Kalau itu penting dan ada di context window, simpen aja di file! File nggak bakal kehapus pas compaction, cuma yang di sesi aja.

Saya juga sadar dari pemikiran agen, dia habisin banyak waktu (dan token) buat ngetes versi lama ekstensi Chrome, padahal tiap versi baru dia simpan di folder terpisah. Wtf.

Di sini saya ganti model ke Sol dengan High reasoning. Luna Max oke buat tugas sehari-hari, nyari, dan sejenisnya, tapi buat kode dan testing nggak begitu cocok buat saya di sini. Skill issue?

Saya udah di level 3 eskalasi frustrasi, jadi saya tambahin rekaman layar.

![](https://substackcdn.com/image/fetch/$s_!uSw7!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F10cc65d3-cf93-4958-84eb-e883c86d3cd0_1984x2263.png)

Dan buat ngebersihin versi-versi lama, saya susulin pesan di tengah tugas.

Kebanyakan agen punya fitur ini di pengaturan. Seringkali saya kirim prompt, terus mikir, "wah perlu susulan info tambahan atau permintaan lain". Ini ngirim prompt kamu waktu agen masih kerja, jadi kamu bisa ngarahin.

![](https://substackcdn.com/image/fetch/$s_!dT2z!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd5cea161-3fee-46ae-8e6e-81c5bcf12884_817x110.png)

13 menit kemudian selesai. Jalannya persis kayak yang saya mau. Good boy Sol!

![](https://substackcdn.com/image/fetch/$s_!f44A!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F26761a27-8936-40c6-8cb9-bd00bcb14789_1643x1875.png)

Jadi ekstensinya jalan, berguna. Paling saya pakai dua kali sebulan. Tapi proses saya nggak bagus, banyak pengingat buat sesi selanjutnya.

Bug itu pasti, buat siapa aja. Kamu tinggal mikir gimana caranya ngasih konteks terbaik biar agen bisa cari jalan buat ngebenerinnya.

**Yang seharusnya saya lakuin:**

1.  Baca rencana mini agen sebelum bilang "bikin aja"
2.  Klarifikasi detail di awal, bukan nemu sebagai bug
3.  Bilang ke agen buat pasang, tes, dan iterasi di Chrome dari awal
4.  Pakai model yang lebih besar buat loop debugging iteratif
5.  Eksplisit soal compaction: kasih tahu agen buat nyimpen pelajaran penting
6.  Cek agen lagi edit dan jalankan file yang sama

Nggak ada yang salah dari agen. Agen sebenernya sangat mumpuni, dia bisa bikin ekstensi Chrome yang jalan dari tangkapan layar dan prompt dua kata. Dia juga bisa ngendaliin Chrome buat ngetes hasil kerjanya sendiri, dan diagnosa bug dari rekaman layar.

Ketidakefisienan ada di cara saya ngarahin. Setiap jam tambahan dan token terbuang berasal dari keputusan yang saya buat (atau nggak saya buat) tentang apa yang harus saya kasih tahu ke agen dan kapan.

Ini video demo yang dihasilkan:

Suka jenis postingan kayak gini? Komen dan kasih tahu ya 😊

### Di balik layar

Beginilah cara postingan ini jadi 😂

![](https://substackcdn.com/image/fetch/$s_!TqKX!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F08472ae1-66a4-4396-9950-26a11155d23c_1662x1460.png)

---

*Terjemahan internal, bukan untuk diterbitkan ulang. Naskah asli: [Ben's session](https://www.bensbites.com/p/bens-session), Ben's Bites, 7 Agustus 2026. Blok sponsor, ajakan berlangganan, dan bagian penutup tidak ikut diterjemahkan.*
