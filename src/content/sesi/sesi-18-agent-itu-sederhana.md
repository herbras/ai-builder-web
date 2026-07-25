---
sesi: 18
title: "Agent Itu Sederhana: Cuma Loop, Tools, dan Konteks"
bagian: arsitektur
summary: "Agent Itu Sederhana: Cuma Loop, Tools, dan Konteks"
hasSlides: true
---

![Agent itu sederhana: loop kecil yang mengulang langkah.](/lessons/sesi/sesi-18-agent-itu-sederhana.svg)

## De-mistifikasi

Agent bukan sihir. Bukan teknologi rumit yang butuh tim 50 orang untuk membangun. Agent yang canggih yang bisa riset, menulis kode, maintain knowledge base, bisa dibangun dalam **400 baris kode**.

Kenapa? Karena agent cuma terdiri dari tiga komponen.

## Tiga komponen inti

### 1. Loop: detak jantung agent

```mermaid
graph LR
    A["Baca"] --> B["Putuskan"]
    B --> C["Eksekusi"]
    C --> D["Cek hasil"]
    D --> A
```

AI baca input → putuskan aksi → eksekusi → cek hasil → ulangi. Itu saja. Ini "heartbeat" setiap agent di dunia.

Sama persis seperti kamu kerja: baca email → putuskan mana yang penting → kerjakan → cek apakah sudah selesai → baca email lagi.

Bedanya: agent tidak istirahat, tidak lupa, dan tidak kehilangan fokus setelah 700 iterasi.

### 2. Tools: cara agent berinteraksi dengan dunia

Cara kerja tools lebih sederhana dari yang kamu bayangkan:

1. AI bilang: "Aku mau baca file X"
2. Harness baca file X, kasih isinya ke AI
3. AI bilang: "Aku mau jalankan command Y"
4. Harness jalankan command Y, kasih hasilnya ke AI

Tidak ada sihir. Tidak ada koneksi misterius. Cuma **permintaan dan respons**, bolak-balik.

Tools yang baik punya tiga sifat:
- **Cepat**: selesai dalam milidetik, bukan detik
- **Sempit**, satu tool, satu fungsi
- **Jelas**: deskripsi yang membuat AI tahu kapan pakai yang mana

Tools bukan REST API wrapper yang lambat dengan 15 parameter opsional. Kalau tool-mu butuh waktu lama atau sering gagal, agent-mu juga akan lambat dan sering gagal.

### 3. Konteks: pembeda antara 2x dan 100x

Ini insight terpenting di seluruh sesi ini:

**Yang menentukan kualitas output agent bukan model-nya** (semua orang pakai model yang sama), **tapi konteks yang kamu kasih.**

CLAUDE.md, skill files, data yang di-load, contoh yang disertakan. Itu yang membuat perbedaan antara agent yang berguna dan agent yang luar biasa.

## Analogi: karyawan jenius hari pertama

Model AI itu seperti karyawan jenius yang baru masuk hari pertama. IQ 180, bisa apa saja, tapi tidak tahu apa-apa soal perusahaanmu.

| Yang membuat produktif | Analogi agent                           |
| ---------------------- | --------------------------------------- |
| SOP perusahaan         | Skill files (`program.md`, `CLAUDE.md`) |
| Akses ke tools kantor  | Tools (baca file, terminal, API)        |
| Briefing dari manajer  | Konteks (prompt, data, contoh)          |
| Feedback dari tim      | Evaluasi dan koreksi                    |

Tanpa keempat itu, karyawan jenius akan menghasilkan kerja yang "terlihat bagus" tapi tidak sesuai kebutuhan. Dengan keempat itu, dia bisa lebih produktif dari 10 karyawan biasa.

## Orang 2x dan orang 100x

Orang yang produktivitasnya naik 2x dan orang yang naik 100x **pakai model yang sama**. Bedanya bukan kecerdasan, tapi arsitektur.

| Orang 2x | Orang 100x |
|-----------|-----------|
| Prompt bagus, tapi baru setiap sesi | CLAUDE.md + skill files yang terus di-improve |
| Pakai AI untuk bantu task | Desain sistem di mana AI yang kerjakan, manusia yang arahkan |
| Copy-paste output AI | Agent yang commit, evaluate, dan iterate sendiri |
| Satu agent, satu task | Skill library yang bisa dikombinasikan |

## Apa yang BUKAN agent

| Sering dikira agent           | Kenyataannya                                             |
| ----------------------------- | -------------------------------------------------------- |
| Chatbot dengan memory         | Masih reactive, cuma jawab pertanyaan                    |
| Auto-complete di IDE          | Tool bantu, bukan entitas otonom                         |
| Pipeline ML otomatis          | Workflow deterministik, bukan agent (tidak ada judgment) |
| "AI wrapper" yang panggil API | Kalau tidak ada loop dan judgment, itu cuma script       |

Agent butuh ketiga komponen: **loop** (bisa iterate), **tools** (bisa bertindak), **konteks** (tahu apa yang harus dilakukan). Kurang satu, bukan agent.

## Implikasi praktis

1. **Jangan mulai dari model**, mulai dari konteks. Tulis CLAUDE.md dulu, skill files dulu. Model bisa di-swap kapan saja.
2. **Jangan mulai dari tools**, mulai dari loop. Agent tanpa loop yang baik = kumpulan tools yang tidak terkoordinasi.
3. **Investasi terbesar di konteks**. Setiap jam yang kamu habiskan menulis skill file yang lebih baik menghasilkan return yang berlipat di setiap sesi berikutnya.

---
