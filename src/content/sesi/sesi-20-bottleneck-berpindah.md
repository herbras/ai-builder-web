---
sesi: 20
title: "Bottleneck Berpindah: Kalau Build Cepat, Apa yang Jadi Lambat?"
bagian: arsitektur
summary: "Bottleneck Berpindah: Kalau Build Cepat, Apa yang Jadi Lambat?"
hasSlides: true
---

![Bottleneck berpindah — alirannya menumpuk di titik tersempit.](/lessons/sesi/sesi-20-bottleneck-berpindah.svg)

## Prinsip dasar

Kalau AI bisa build fitur dalam 2 jam, tapi planning masih butuh 2 minggu, **planning jadi bottleneck baru.**

Kalau engineering pakai agent tapi QA masih manual 3 hari, **QA jadi bottleneck.**

Kalau engineering dan QA sudah AI-native tapi marketing masih manual, **marketing jadi penghambat.**

Ini bukan masalah baru. Ini Theory of Constraints yang sudah dikenal sejak 1980-an: **sistem hanya secepat komponen paling lambatnya.** Yang baru adalah seberapa dramatis AI menggeser kecepatan satu komponen tanpa menyentuh yang lain.

## Tiga bottleneck klasik

### 1. Product Management bottleneck

```mermaid
graph LR
    A["Planning 2 minggu"] --> B["Build 2 jam"]
    B --> C["Test 1 hari"]
    C --> D["Deploy 30 menit"]

    style A fill:#ff6b6b,color:#fff
```

PM masih menulis spec selama berminggu-minggu. Engineer yang pakai agent bisa build dalam hitungan jam. Hasilnya: engineer menunggu spec. Pipeline kosong bukan karena kurang kapasitas, tapi kurang input.

**Solusi:** PM juga harus AI-first, spec ditulis sebagai skill file yang bisa langsung dikonsumsi agent, bukan dokumen 20 halaman yang harus "diterjemahkan" ke task.

### 2. QA bottleneck

```mermaid
graph LR
    A["Planning2 hari"] --> B["Build\n2 jam"]
    B --> C["QA\n3 hari"]
    C --> D["Deploy\n30 menit"]

    style C fill:#ff6b6b,color:#fff
```

Fitur dibangun pagi, tapi antri di QA sampai Kamis. Manual testing untuk fitur yang di-build AI. Ironi: AI build 10x lebih cepat, tapi QA masih cek satu per satu.

**Solusi:** Integrasikan evaluasi otomatis ke dalam loop agent (seperti `eval.py` di AutoResearch). Agent yang build juga harus test. Manusia QA bergeser dari "tester" ke "penilai kualitas test suite."

### 3. Organisasi bottleneck

```mermaid
graph LR
    A["Product\nAI-native"] --> B["Engineering\nAI-native"]
    B --> C["QA\nAI-native"]
    C --> D["Marketing\nManual"]
    D --> E["Customer"]

    style D fill:#ff6b6b,color:#fff
```

Satu fungsi sudah AI-native, yang lain masih manual. Semua fungsi harus bergerak di kecepatan yang relatif sama. Kalau tidak, bottleneck hanya berpindah, bukan hilang.

## Solusi: bukan "percepat semuanya"

Kesalahan umum: "Kita harus AI-kan semua fungsi sekarang!" Itu mahal, chaotic, dan tidak efektif.

Yang benar: **identifikasi constraint, AI-kan constraint itu.**

1. Petakan flow end-to-end (dari ide sampai customer)
2. Ukur waktu setiap tahap
3. Temukan tahap paling lambat
4. AI-kan tahap itu dulu
5. Ulangi, constraint baru akan muncul

Ini bukan one-time fix. Ini continuous process.

## Contoh Founderplus

Ratchet loop vault sudah AI-native:

| Tahap | Kecepatan | Status |
|-------|-----------|--------|
| Ingest (scan `raw/inbox/`) | Menit | AI-native |
| Compile (generate wiki) | Menit | AI-native |
| Evaluate (score 0-100) | Detik | AI-native |
| Enhance (isi gap, cross-link) | Menit | AI-native |
| Ratchet (commit/revert) | Detik | AI-native |

Tapi kalau `raw/` input dari tim lambat masuk, misalnya meeting notes baru di-upload seminggu kemudian, **itu jadi bottleneck baru**. Sistem AI secepat apapun tidak bisa memproses data yang belum ada.

Solusi yang sedang berjalan: bikin input semudah mungkin (`/catat` dari chat, auto-import dari meeting tools), supaya jarak antara aktivitas dan data di vault sependek mungkin.

## Peran baru di era AI

Bottleneck yang berpindah juga mengubah peran dalam tim:

| Peran lama | Peran baru | Jumlah |
|-----------|-----------|--------|
| Banyak executor | **Architect** (1-2 orang) | Desain SOP, tulis skill files, kritisi output AI |
| Sedikit lead | **Operator** (semua orang lain) | Eksekusi task yang di-assign sistem, review output |

**Kemampuan mengkritik AI akan lebih berharga dari kemampuan menulis kode.** Kenapa? Karena menulis kode bisa di-delegate ke agent. Menilai apakah kode itu benar, sesuai konteks bisnis, dan tidak akan meledak di production. Itu butuh judgment manusia.

## Rangkuman Sesi 1–20

Kita sudah menempuh perjalanan dari fondasi sampai strategi:

| Bagian | Sesi | Inti |
|--------|------|------|
| **Fondasi** | 1-5 | Skill, Workflow, Agent. tiga building block |
| **Cara kerja efektif** | 6-11 | Prompting, context file, token, feedback loop |
| **Tools dan practice** | 12-15 | Scripting, RTK, AutoResearch, rangkuman |
| **Arsitektur dan strategi** | 16-20 | Tiga lapis, latent vs deterministik, agent sederhana, AI-first, bottleneck |

Pesan terakhir:

1. **Agent itu sederhana**, loop, tools, konteks. Jangan overcomplicate.
2. **Konteks mengalahkan kecerdasan**, CLAUDE.md yang baik > model yang mahal.
3. **Pisahkan latent dan deterministik**, tahu kapan AI boleh mikir, kapan harus pasti.
4. **AI-first, bukan AI-assisted**, redesign proses, bukan cuma tambah tools.
5. **Bottleneck selalu berpindah**, selesaikan satu, yang baru muncul. Itu normal. Itu progress.

Selamat. Kamu sudah punya mental model untuk bekerja dengan AI agent secara efektif. Sekarang waktunya praktik.

---
