---
sesi: 16
title: "Arsitektur Tiga Lapis: Tebal di Atas, Tipis di Tengah, Pasti di Bawah"
bagian: arsitektur
summary: "Arsitektur Tiga Lapis: Tebal di Atas, Tipis di Tengah, Pasti di Bawah"
hasSlides: true
---

![Arsitektur tiga lapis: model di atas, lapisan penghubung, fondasi di bawah.](/lessons/sesi/sesi-16-arsitektur-tiga-lapis.svg)

## Pertanyaan utama

Setiap kali kamu membangun sistem agent, ada satu pertanyaan desain yang paling penting: **di mana taruh kecerdasan, dan di mana taruh kepastian?**

Jawabannya membentuk arsitektur tiga lapis.

## Tiga lapis

```mermaid
graph TD
    subgraph ATAS["Lapisan Atas, Skill / Markdown"]
        A1["program.md"]
        A2["CLAUDE.md"]
        A3["SKILL.md"]
    end

    subgraph TENGAH["Lapisan Tengah, Harness / CLI"]
        B1["Claude Code / Hermes Agent"]
        B2["~200 baris kode"]
        B3["JSON masuk, teks keluar"]
    end

    subgraph BAWAH["Lapisan Bawah, Code / Data"]
        C1["git commit / revert"]
        C2["evaluate.md scoring"]
        C3["SQL query, hitung angka"]
    end

    ATAS --> TENGAH --> BAWAH
```

### Lapisan Atas: Skill dan Markdown

Ini tempat **judgment, proses, dan pengetahuan domain**. Di sini kecerdasan tinggal. Boleh salah, boleh belajar, boleh berubah. Contoh: `program.md` (instruksi ratchet loop), `CLAUDE.md` (aturan vault), skill files.

Ini 90% dari value yang kamu bangun. Kalau kamu hanya punya waktu memperbaiki satu hal, perbaiki lapisan ini.

### Lapisan Tengah: Harness / CLI

Penghubung sesimpel mungkin antara atas dan bawah. Tugasnya cuma satu: **nyambungkan**. JSON masuk dari model, teks keluar ke user. Idealnya sekitar 200 baris kode, tidak lebih.

Contoh: Claude Code, Hermes Agent. Mereka tidak "pintar", mereka cuma jembatan.

### Lapisan Bawah: Code dan Data

Tempat **kepastian absolut**. Query database harus return data yang benar. Git commit harus benar-benar commit. Hitung angka harus akurat. Tidak ada ruang untuk halusinasi di sini.

Contoh: `evaluate.md` (formula scoring 0-100), git operations, file I/O.

## Prinsip arah

| Arah | Artinya |
|------|---------|
| Dorong kecerdasan **KE ATAS** | Judgment dan proses → masuk ke skill files |
| Dorong eksekusi **KE BAWAH** | Operasi deterministik → masuk ke code/scripts |
| Jaga tengah **SETIPIS MUNGKIN** | Harness cuma menyambungkan, bukan memproses |

## Anti-pattern: harness yang terlalu gemuk

Kalau harness-mu punya 40+ tool definitions, MCP round-trip yang lambat, dan logic bisnis di dalamnya, kamu sudah salah arah. Harness gemuk berarti:

- Setiap update model butuh update harness juga
- Debugging jadi susah karena logic tersebar di dua tempat
- Latency naik karena terlalu banyak tool call

Solusinya selalu sama: **pindahkan logic ke atas** (skill) atau **ke bawah** (code).

## Contoh Founderplus

| Lapisan | Implementasi |
|---------|-------------|
| **Atas** | `program.md`. instruksi 5-step ratchet loop, aturan per divisi |
| **Tengah** | Claude Code. terima instruksi, jalankan tools, return output |
| **Bawah** | `evaluate.md` (10 kriteria scoring), git commit/revert, file operations |

Saat manusia menjalankan `/compile`, yang terjadi:
1. Claude Code baca `program.md` (atas → tengah)
2. Claude Code jalankan evaluasi, hitung skor (tengah → bawah)
3. Skor naik → git commit. Skor turun → git revert. (bawah, deterministik)

## Contoh Use Case: Tiga Lapis dalam Berbagai Skenario

### 1. Customer Support Agent

| Lapisan | Isi | Contoh |
|---------|-----|--------|
| **Atas** | Skill: cara handle komplain, eskalasi, tone of voice | "Kalau pelanggan marah, acknowledge dulu, jangan langsung solusi" |
| **Tengah** | Harness: terima tiket, panggil model, kirim respons | API gateway sederhana |
| **Bawah** | Code: lookup order status, cek refund policy, update tiket di CRM | SQL query, API call ke payment gateway |

AI **boleh** memutuskan nada bicara dan urutan penjelasan (atas). AI **tidak boleh** menghitung refund amount sendiri. Itu harus dari database (bawah).

### 2. Content Pipeline (Blog/Newsletter)

| Lapisan | Isi | Contoh |
|---------|-----|--------|
| **Atas** | Skill: panduan SEO, gaya penulisan, target keyword, struktur artikel | "Judul max 60 karakter, H2 tiap 300 kata, CTA di akhir" |
| **Tengah** | Harness: terima brief, generate draft, publish | Workflow automation |
| **Bawah** | Code: cek keyword density, validasi internal links, publish ke CMS | Script Python, API CMS |

AI **boleh** menulis artikel dan memilih angle (atas). AI **tidak boleh** mengarang statistik atau URL. Itu harus dari data yang sudah diverifikasi (bawah).

### 3. Onboarding Karyawan Baru

| Lapisan | Isi | Contoh |
|---------|-----|--------|
| **Atas** | Skill: panduan orientasi per divisi, FAQ, kultur perusahaan | "Minggu 1: kenalkan tim. Minggu 2: shadowing. Minggu 3: task pertama." |
| **Tengah** | Harness: chatbot internal yang jawab pertanyaan karyawan baru | Bot Slack/Teams |
| **Bawah** | Code: cek status onboarding di HRIS, assign task di project management, kirim reminder | API call ke BambooHR, Linear |

AI **boleh** menjawab pertanyaan kontekstual dan menyesuaikan tone (atas). AI **tidak boleh** mengubah data karyawan atau menandai onboarding selesai tanpa verifikasi HR (bawah).

### Pola yang sama

Perhatikan di semua contoh:
- **Atas** selalu soal *judgment*: nada bicara, urutan, strategi
- **Bawah** selalu soal *kepastian*: data, kalkulasi, status
- **Tengah** selalu tipis, cuma menyambungkan

Kalau kamu bisa memisahkan "mana yang boleh kreatif" dan "mana yang harus pasti" di use case apapun, kamu sudah mengerti arsitektur tiga lapis.

## Kenapa ini penting?

**Setiap kali model AI lebih pintar, semua skill otomatis lebih baik.** Kamu tidak perlu menulis ulang kode. `program.md` yang sama, dibaca model yang lebih canggih, menghasilkan output yang lebih baik, gratis.

Sementara lapisan bawah tetap reliable. Git commit tidak berubah. Formula scoring tetap sama. Kepastian tidak terganggu.

Ini yang membuat arsitektur tiga lapis **future-proof**: kemajuan AI mengalir langsung ke lapisan atas tanpa merusak lapisan bawah.

---
