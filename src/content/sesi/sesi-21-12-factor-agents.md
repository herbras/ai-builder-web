---
sesi: 21
title: "12-Factor Agents: Biar Agent Nggak Gampang Ngaco"
bagian: arsitektur
summary: "Dua belas kebiasaan untuk membuat agent yang jelas, bisa dihentikan, aman saat gagal, dan siap dipakai orang lain."
hasSlides: false
heroImage: "/lessons/sesi/sesi-21-12-factor-agents.svg"
isNew: true
required: true
---

> Materi ini mengadaptasi [12-Factor Agents dari HumanLayer](https://github.com/humanlayer/12-factor-agents). Dex Horthy dan para kontributor merilis materi aslinya dengan lisensi CC BY-SA 4.0. Penjelasan di bawah memakai contoh baru dan bahasa Indonesia untuk pemula.

## Hasil belajar

Setelah selesai, kamu bisa:

- menjelaskan tugas AI dan tugas kode biasa dalam sebuah agent;
- menemukan bagian agent yang rawan salah;
- memakai checklist 12 faktor saat merancang atau mengecek agent.

## Mulai dari gambaran kecil

Anggap agent sebagai anak magang yang pintar. Ia bisa membaca permintaan, memilih langkah, dan menulis jawaban. Ia tetap butuh aturan kerja, buku catatan, serta orang yang bisa dimintai izin.

Agent yang siap dipakai user punya empat bagian:

```mermaid
graph LR
    A["User memberi tujuan"] --> B["AI memilih langkah"]
    B --> C["Kode menjalankan aksi"]
    C --> D["Hasil masuk buku catatan"]
    D --> B
    B --> E["Minta izin manusia"]
    E --> D
```

AI memilih. Kode menjalankan. Sistem menyimpan kejadian. Manusia memegang keputusan yang berisiko.

12 faktor membantu kamu merapikan empat bagian itu.

## 1. Ubah bahasa manusia menjadi perintah yang rapi

**Versi bayi:** user boleh ngomong bebas. Agent mengubah ucapan itu menjadi formulir yang bisa dibaca kode.

User menulis:

> Buat invoice Rp750.000 untuk Acme.

Agent menghasilkan:

```json
{
  "intent": "buat_invoice",
  "pelanggan": "Acme",
  "jumlah": 750000
}
```

Kode membaca formulir itu, mengecek datanya, lalu membuat invoice. Format yang rapi mengurangi tebakan.

**Cek desainmu:** output AI punya bentuk yang tetap, atau kamu masih menebak isi paragrafnya?

## 2. Simpan prompt sebagai milikmu

**Versi bayi:** prompt adalah resep kerja. Simpan resepnya di dapurmu sendiri.

Framework sering memberi prompt tersembunyi. Kamu bisa membuat demo dengan cepat, lalu kesulitan mencari penyebab saat hasilnya meleset. Simpan prompt di project agar tim bisa membaca, mengubah, memberi versi, dan mengujinya.

**Cek desainmu:** kamu bisa membuka satu file dan melihat instruksi lengkap yang dibaca model?

## 3. Pilih isi tas bekal AI

**Versi bayi:** context window adalah tas bekal. Isi tas dengan barang yang dipakai untuk tugas hari ini.

Context bisa berisi instruksi, data customer, hasil tool, riwayat kerja, dan contoh output. Tumpukan chat mentah membuat AI mencari jarum di gudang. Susun konteks agar pendek, jelas, dan aman.

Contoh isi yang berguna untuk agent refund:

- aturan refund toko;
- data order yang diminta;
- keputusan dan error dari langkah sebelumnya;
- bentuk jawaban yang harus dibuat.

Data kartu kredit lengkap tidak perlu masuk ke model.

**Cek desainmu:** tiap potong konteks membantu keputusan berikutnya?

## 4. Anggap tool call sebagai slip pesanan

**Versi bayi:** AI menulis slip pesanan. Kode dapur yang memasak.

AI boleh menghasilkan:

```json
{
  "intent": "cari_order",
  "order_id": "ORD-123"
}
```

Kode tetap memegang API key, validasi, batas uang, dan cara memanggil database. Pemisahan ini membuat tindakan agent lebih aman dan mudah dites.

**Cek desainmu:** model memilih tindakan, sedangkan kode menentukan cara menjalankannya?

## 5. Pakai satu buku catatan kerja

**Versi bayi:** status kerja dan cerita kerja tinggal di buku yang sama.

Kamu sering punya dua catatan. Catatan pertama menyimpan status seperti `menunggu_izin`. Catatan kedua menyimpan chat dan hasil tool. Dua catatan mudah berbeda isi.

Simpan kejadian sebagai satu urutan:

```text
1. user_minta_refund
2. order_ditemukan
3. izin_manager_diminta
4. manager_menyetujui
5. refund_selesai
```

Dari urutan itu, sistem tahu posisi kerja dan alasan di baliknya.

**Cek desainmu:** kamu bisa memahami kondisi agent dengan membaca satu riwayat?

## 6. Sediakan mulai, jeda, dan lanjut

**Versi bayi:** agent perlu tombol save seperti game.

Pekerjaan bisa menunggu webhook, pembayaran, proses server, atau jawaban manusia. Agent harus menyimpan posisi lalu berhenti memakai komputer. Saat kabar datang, agent melanjutkan dari posisi yang tersimpan.

Hindari proses yang tidur di memori selama berjam-jam. Server bisa mati dan agent kehilangan tempat terakhir.

**Cek desainmu:** agent bisa dilanjutkan setelah server restart?

## 7. Ajari agent memanggil manusia

**Versi bayi:** agent perlu tahu kapan harus memanggil orang dewasa.

`minta_izin_manusia` bisa menjadi output terstruktur seperti tool lain:

```json
{
  "intent": "minta_izin_manusia",
  "pertanyaan": "Refund Rp2.500.000 boleh diproses?",
  "alasan": "Jumlah melewati batas otomatis",
  "pilihan": ["setujui", "tolak"]
}
```

Sistem mengirim pertanyaan ke manusia lalu menyimpan jawabannya. Agent tidak perlu pura-pura yakin.

**Cek desainmu:** ada jalan keluar saat data kurang atau risikonya besar?

## 8. Pegang kendali atas alurnya

**Versi bayi:** kamu yang memasang lampu merah dan lampu hijau.

Beberapa langkah boleh berjalan langsung, misalnya membaca daftar produk. Langkah seperti mengirim email massal, mengubah data produksi, dan memindahkan uang perlu berhenti untuk pemeriksaan.

Kode menentukan kapan agent:

- melanjutkan loop;
- berhenti dan menyimpan posisi;
- meminta izin;
- menutup pekerjaan.

Framework boleh membantu. Aturan alur tetap terlihat di projectmu.

**Cek desainmu:** kamu bisa menunjuk baris kode yang menghentikan tindakan berisiko?

## 9. Masukkan error yang pendek dan berguna

**Versi bayi:** kalau gagal, beri catatan yang bisa dipakai untuk mencoba lagi.

Pesan `Terjadi kesalahan` tidak membantu. Beri nama tool, penyebab, dan data yang boleh diperbaiki.

```text
tool: buat_invoice
masalah: email pelanggan kosong
boleh_dicoba: minta email pelanggan
```

Beri batas percobaan. Tiga kegagalan berurutan cukup untuk berhenti dan memanggil manusia. Loop tanpa batas menghabiskan token dan bisa mengulang tindakan yang sama.

**Cek desainmu:** agent tahu apa yang perlu diubah setelah tool gagal?

## 10. Beri satu agent pekerjaan yang sempit

**Versi bayi:** satu anak magang memegang satu meja kerja.

Agent dengan 50 tool mudah salah memilih. Mulai dengan tugas yang bisa selesai dalam beberapa langkah. Pisahkan agent riset, agent invoice, dan agent support bila aturan kerjanya berbeda.

Kamu boleh memperbesar ruang kerja setelah hasilnya stabil dan tesnya lulus.

**Cek desainmu:** tugas agent bisa dijelaskan dalam satu kalimat pendek?

## 11. Biarkan agent masuk dari pintu yang dipakai user

**Versi bayi:** user tidak perlu pindah rumah untuk meminta bantuan.

Agent bisa menerima tugas dari web, WhatsApp, Slack, email, cron, atau webhook. Semua pintu mengirim event ke alur yang sama. Jawaban bisa kembali lewat pintu asal.

Pola ini membantu agent bekerja di belakang layar. Agent menghubungi manusia saat perlu izin atau informasi tambahan.

**Cek desainmu:** logika utama terpisah dari tampilan chat?

## 12. Buat agent seperti kalkulator tanpa ingatan rahasia

**Versi bayi:** beri buku catatan, lalu minta satu keputusan berikutnya.

Agent menerima riwayat kejadian dan menghasilkan langkah selanjutnya. Ia tidak mengandalkan isi RAM atau ingatan tersembunyi dari proses lama.

```text
keadaan sekarang + event baru -> langkah berikutnya
```

Pola ini mirip reducer. Input yang sama semestinya menghasilkan keputusan dengan bentuk yang bisa diperiksa. Kamu bisa memutar ulang kejadian untuk mencari sumber masalah.

**Cek desainmu:** setelah proses mati, riwayat tersimpan cukup untuk melanjutkan pekerjaan?

## Contoh utuh: agent refund

Seorang customer menulis, “Tolong refund order ORD-123.”

1. Agent mengubah kalimat menjadi `cari_order`.
2. Kode mengambil order dan menambah hasilnya ke riwayat.
3. Agent membaca aturan refund dari konteks.
4. Nilainya melewati batas otomatis, jadi agent membuat `minta_izin_manusia`.
5. Sistem menyimpan posisi dan berhenti.
6. Manager menekan “Setujui” dari WhatsApp.
7. Webhook menambah event persetujuan lalu melanjutkan agent.
8. Kode memproses refund dan mengirim hasil ke customer.

Alur ini bisa diperiksa. Tim tahu siapa meminta, siapa menyetujui, tool mana yang berjalan, dan error apa yang muncul.

## Anti-pattern yang perlu kamu hindari

| Hindari | Ganti dengan |
|---|---|
| Satu agent memegang puluhan pekerjaan | Agent kecil dengan tugas yang jelas |
| Prompt tersembunyi di framework | Prompt tersimpan dan punya versi |
| Seluruh chat dilempar ke model | Konteks yang dipilih untuk keputusan saat ini |
| Tool berisiko langsung dijalankan | Validasi dan izin manusia sebelum eksekusi |
| Agent mencoba sampai token habis | Batas retry dan eskalasi ke manusia |
| Status hidup di RAM server | Riwayat event yang bisa disimpan dan dimuat |
| Logika hanya bisa dipakai dari chat web | API dan webhook yang menerima event dari banyak pintu |

## Checklist audit 12 faktor

Centang berdasarkan agent yang sedang kamu bangun.

- [ ] Permintaan user berubah menjadi data terstruktur.
- [ ] Prompt bisa dibaca dan diedit oleh tim.
- [ ] Konteks berisi data yang dibutuhkan untuk langkah saat ini.
- [ ] Kode memegang eksekusi tool.
- [ ] Satu riwayat cukup untuk melihat status kerja.
- [ ] Agent bisa mulai, jeda, dan lanjut.
- [ ] Agent bisa meminta bantuan manusia.
- [ ] Kode memegang control flow.
- [ ] Error masuk ke konteks dalam bentuk pendek.
- [ ] Tugas agent punya batas yang jelas.
- [ ] Agent bisa dipicu dari channel yang dibutuhkan user.
- [ ] Agent bisa pulih dari riwayat tanpa memori tersembunyi.

Kamu tidak perlu mencentang dua belas kotak pada versi pertama. Pilih faktor yang menutup risiko terbesar. Agent yang memindahkan uang butuh izin manusia dan riwayat audit sejak awal. Agent peringkas artikel bisa mulai dari prompt, konteks, dan batas tugas.

## Latihan 20 menit

Pilih satu agent yang pernah kamu buat atau ingin kamu buat.

1. Tulis tujuan agent dalam satu kalimat.
2. Tulis output terstruktur untuk satu langkah.
3. Tentukan satu tindakan yang perlu izin manusia.
4. Tentukan batas retry.
5. Pilih event yang harus disimpan agar pekerjaan bisa dilanjutkan.

Hasil latihan cukup satu halaman. Bawa ke komunitas kalau kamu ingin dibedah bareng.

## Cek pemahaman

<details>
  <summary><strong>Siapa yang boleh memegang API key dan menjalankan refund?</strong></summary>
  <p>Kode aplikasi. Model memilih intent dan mengisi data yang diperlukan.</p>
</details>

<details>
  <summary><strong>Agent menunggu persetujuan manager selama dua jam. Apa yang harus dilakukan?</strong></summary>
  <p>Simpan riwayat dan posisi kerja, hentikan proses, lalu lanjutkan lewat webhook saat jawaban datang.</p>
</details>

<details>
  <summary><strong>Tool gagal tiga kali dengan error yang sama. Apa langkah berikutnya?</strong></summary>
  <p>Hentikan retry dan minta bantuan manusia dengan ringkasan error.</p>
</details>

<details>
  <summary><strong>Kenapa agent kecil lebih mudah dipercaya?</strong></summary>
  <p>Konteksnya lebih pendek, pilihan tool lebih sedikit, dan tesnya punya batas yang jelas.</p>
</details>

## Pegangan terakhir

Mulai dari agent kecil. Simpan prompt dan riwayatnya. Biarkan kode menjalankan tindakan. Pasang pintu untuk meminta izin manusia. Empat keputusan ini sudah menutup banyak sumber masalah pada agent pertama.

