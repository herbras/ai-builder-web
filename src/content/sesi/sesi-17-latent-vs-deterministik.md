---
sesi: 17
title: "Latent vs Deterministik: Mana yang Boleh Mikir, Mana yang Harus Pasti"
bagian: arsitektur
summary: "Latent vs Deterministik: Mana yang Boleh Mikir, Mana yang Harus Pasti"
hasSlides: true
---

![Latent (awan ide) vs deterministik (roda gigi presisi).](/lessons/sesi/sesi-17-latent-vs-deterministik.svg)

## Dua jenis langkah

Setiap langkah di sistem agent itu **salah satu dari dua jenis**. Dan salah menempatkan = bencana.

### Latent space

Tempat AI **boleh mikir**. Judgment, sintesis, pattern recognition. Hasilnya bisa bervariasi, dan itu tidak apa-apa, justru itu nilainya.

Contoh:
- "Apakah changelog ini sudah lengkap?"
- "Siapa founder yang paling cocok untuk kohort ini?"
- "Apa gap antara yang dikatakan tim dan yang sebenarnya dibangun?"

### Deterministik

Tempat **kepastian absolut**. Same input, same output, setiap saat. Tidak ada ruang untuk interpretasi.

Contoh:
- SQL query: `SELECT COUNT(*) FROM users WHERE active = true`
- Hitung rata-rata: `(80 + 70 + 90) / 3 = 80`
- Git operation: `git commit -m "update wiki"`

## Analogi makan malam

Bayangkan kamu mengatur tempat duduk makan malam.

**8 orang?** AI bisa bantu. Pertimbangkan kepribadian, dinamika sosial, siapa yang sudah lama tidak ketemu. Ini judgment call yang tepat untuk latent space.

**800 orang?** Jangan kasih ke AI. Dia akan menghasilkan seating chart yang *terlihat* masuk akal tapi penuh error, nama duplikat, meja yang over-capacity, pasangan yang terpisah. Itu masalah deterministik (constraint satisfaction) yang dipaksa ke latent space.

Aturannya sederhana: **kalau kamu bisa menulis algoritma yang pasti benar, jangan minta AI "mikir".**

## Contoh AutoResearch

Ingat dari sesi 14, AutoResearch punya dua file yang berbeda sifatnya:

| File | Jenis | Penjelasan |
|------|-------|-----------|
| `train.py` | **Latent** | Agent boleh eksperimen bebas. ubah arsitektur, hyperparameter, strategi training |
| `eval.py` | **Deterministik** | Terkunci. harus selalu menghasilkan skor yang benar dan konsisten |

Kalau `eval.py` juga boleh diedit agent, dia bisa "curang", menurunkan standar evaluasi supaya skor terlihat naik. Itu bencana yang terlihat seperti kemajuan.

## Contoh Founderplus

| Task | Jenis | Kenapa |
|------|-------|--------|
| "Nilai kualitas wiki secara keseluruhan" | **Latent** | Butuh judgment. apakah kontennya koheren? Apakah cross-link sudah cukup? |
| "Hitung score wiki 0-100" | **Deterministik** | Formula pasti di `evaluate.md`. 10 kriteria dengan bobot tetap |
| "Tentukan divisi mana yang perlu perhatian" | **Latent** | Butuh interpretasi data, konteks, prioritisasi |
| "Hitung berapa hari sejak update terakhir" | **Deterministik** | Aritmatika tanggal. harus selalu benar |
| "Tulis rangkuman progress mingguan" | **Latent** | Sintesis dari banyak sumber, judgment tentang apa yang penting |
| "List semua file di `raw/inbox/`" | **Deterministik** | File system operation. hasilnya pasti |

## Aturan praktis

```mermaid
graph TD
    Q{"Hasilnya HARUS benar\nsetiap saat?"}
    Q -- Ya --> D["Deterministik\nTulis kode/query/formula"]
    Q -- Tidak --> L{"Butuh judgment\natau sintesis?"}
    L -- Ya --> AI["Latent\nKasih ke AI"]
    L -- Tidak --> D
```

**Kalau ragu, tanya:** "Apakah saya bisa menulis unit test untuk hasil yang diharapkan?" Kalau ya → deterministik. Kalau tidak (karena hasilnya bisa bervariasi dan tetap benar) → latent.

## Kesalahan umum

| Kesalahan                       | Akibat                                      | Solusi                                     |
| ------------------------------- | ------------------------------------------- | ------------------------------------------ |
| Minta AI hitung angka kompleks  | Hasil sering salah tapi terlihat masuk akal | Tulis fungsi deterministik                 |
| Minta AI generate SQL           | Query bisa hallucinate nama kolom           | Validate schema, atau tulis query template |
| Hardcode judgment dalam if-else | Sangat rapuh, tidak bisa handle edge case   | Kasih ke AI dengan konteks yang cukup      |
| Minta AI sort 500 item          | Urutannya pasti ada yang tertukar           | Pakai `sort()`. sudah ada sejak 1960-an    |

## Pelajaran utama

1. **Setiap langkah di agent harus sadar jenisnya**, latent atau deterministik
2. **Salah taruh lebih berbahaya daripada salah implementasi**. AI yang menghitung angka kompleks akan salah dengan percaya diri
3. **Dua jenis ini saling melengkapi**. AI yang baik tahu kapan harus mikir dan kapan harus memanggil fungsi pasti
4. **Desain eval.py-mu sebelum train.py-mu**, tentukan apa yang harus pasti sebelum memberikan kebebasan

---
