---
sesi: 9
title: "Prompt Cache dan Token: Kenapa Biaya Bisa Membengkak"
bagian: cara-kerja
summary: "Token dan Prompt Cache: kenapa biaya bisa membengkak dan cara menghemat"
hasSlides: true
---
> Sumber: [Anthropic, Prompt Caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), [Anthropic, Context Windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)

---

## Apa itu token?

Token adalah unit terkecil yang diproses AI. Kira-kira:

![Tumpukan token yang makin tinggi tiap pesan, sementara cache simpan salinan biar hemat](/lessons/sesi/sesi-09-token-dan-cache.svg)

- 1 token = 3-4 karakter bahasa Inggris
- 1 token = 1-2 karakter bahasa Indonesia (karena non-Latin)
- 1 halaman teks = sekitar 300-500 token

**Setiap token = biaya.** Baik input (apa yang kamu kirim) maupun output (apa yang AI balas).

## Bagaimana context window bekerja

**Setiap pesan baru membawa SEMUA pesan sebelumnya.** Semua riwayat percakapan disimpan utuh di "jendela konteks" AI. Percakapan pesan ke-10 = AI membaca ulang 9 pesan sebelumnya + pesan baru.

```
Pesan 1:  [user] + [assistant]                    = 500 token
Pesan 2:  [pesan 1] + [user] + [assistant]         = 1.500 token
Pesan 3:  [pesan 1+2] + [user] + [assistant]       = 3.000 token
...
Pesan 10: [pesan 1-9] + [user] + [assistant]       = 25.000+ token
```

**Ini kenapa 10 pesan pendek bisa lebih mahal dari 1 pesan panjang.**

## Prompt cache: penyelamat biaya

Prompt cache menyimpan bagian percakapan yang sama supaya tidak perlu diproses ulang. Ini **menghemat waktu dan biaya** secara signifikan.

Cara kerjanya:
1. Pertama kali kamu kirim pesan, system prompt + context di-cache
2. Pesan berikutnya **dalam 5 menit** → cache hit, jauh lebih murah
3. Lewat 5 menit → cache expired, bayar full lagi

## Tips hemat token untuk user biasa

| Tips | Kenapa |
|------|--------|
| **Tulis pesan lengkap, jangan sepotong-sepotong** | 1 pesan panjang < 5 pesan pendek dari sisi cost |
| **Jangan tanya "apa kamu paham?" lalu lanjut** | Setiap bolak-balik = akumulasi token |
| **Pakai slash command** | Skill dimuat sekali, prosedur sudah jelas. minim bolak-balik |
| **Sertakan konteks di pesan pertama** | Front-loading = lebih sedikit klarifikasi di belakang |
| **Jangan restart percakapan tanpa alasan** | Sesi baru = prompt cache hilang, bayar ulang dari nol |

## Context window budget

Claude model terbaru punya context window hingga **1 juta token** (sekitar 2.000 halaman). Tapi bukan berarti gratis. Semakin besar context, semakin mahal per pesan.

---
