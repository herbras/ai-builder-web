---
sesi: 19
title: "AI-Assisted vs AI-First: Bedanya Langit dan Bumi"
bagian: arsitektur
summary: "AI-Assisted vs AI-First: Bedanya Langit dan Bumi"
hasSlides: true
---

![AI-assisted (tangga curam) vs AI-first (jalur landai).](/lessons/sesi/sesi-19-ai-assisted-vs-ai-first.svg)

## Kebanyakan tim "pakai AI" tapi tidak berubah

Engineer buka Cursor. PM draft spec pakai ChatGPT. QA coba AI test. Terasa modern, terasa produktif.

Tapi coba lihat lebih dalam: workflow tetap sama. Sprint cycle tetap 2 minggu. Jira board tetap penuh. Meeting mingguan tetap berjalan. QA sign-off tetap 3 hari.

AI ditambahkan ke loop yang sudah ada. Loop-nya sendiri tidak didesain ulang.

Efisiensi naik 10-20%. Bukan perubahan struktural. **Itu AI-assisted.**

## Apa itu AI-first?

AI-first = redesign proses, arsitektur, dan organisasi dengan asumsi **AI adalah builder utama**.

Pertanyaannya bukan "gimana AI bantu engineer?" tapi **"gimana semua distrukturkan supaya AI yang bangun, manusia yang kasih arahan dan judgment?"**

Bedanya bukan aditif (tambah sedikit). Bedanya **multiplikatif** (ubah cara kerja).

## Perbandingan

| Aspek            | AI-Assisted                  | AI-First                                         |
| ---------------- | ---------------------------- | ------------------------------------------------ |
| Proses           | Proses lama + AI ditambahkan | Proses didesain ulang untuk AI                   |
| Sprint           | 2 minggu, sama seperti dulu  | Fitur di-ship pagi, A/B test siang, iterate sore |
| Peran manusia    | Eksekutor yang dibantu AI    | Pemberi arahan dan penilai kualitas              |
| Output per orang | 1,2x dari sebelumnya         | 5-10x dari sebelumnya                            |
| Yang berubah     | Tool yang dipakai            | Cara kerja secara fundamental                    |

## Tanda kamu masih AI-assisted

Jawab jujur:
- Sprint cycle masih sama?
- Jira board masih penuh task kecil?
- Meeting mingguan masih wajib dan durasinya sama?
- QA sign-off masih 3 hari?
- Engineer masih menulis semua kode sendiri lalu "review" pakai AI?

Kalau mayoritas jawabannya "ya". AI ditambahkan ke proses lama, bukan proses yang didesain ulang.

## Vibe coding bukan AI-first

Ada kesalahpahaman umum: "Saya prompt AI terus dia generate kode, berarti saya AI-first."

Tidak. **Vibe coding = prompting tanpa sistem.** Hasilnya prototipe yang terlihat bagus tapi:
- Tidak ada test
- Tidak ada evaluasi otomatis
- Tidak ada ratchet mechanism
- Begitu ada bug, kamu harus debug manual

AI-first punya **sistem**: context files, evaluasi otomatis, feedback loop, ratchet. AI bekerja dalam kerangka yang didesain supaya output-nya bisa dipercaya.

## Contoh AI-first dalam aksi

**Skenario tradisional (AI-assisted):**
1. PM tulis spec (1 minggu)
2. Engineer breakdown task (2 hari)
3. Engineer build (1 minggu)
4. QA test (3 hari)
5. Fix bug (2 hari)
6. Deploy (1 hari)
Total: ~3-4 minggu

**Skenario AI-first:**
1. PM tulis spec dalam skill file (1 hari)
2. Agent build berdasar spec + context (jam-an)
3. Agent jalankan test suite otomatis (menit)
4. Manusia review output + judgment call (jam-an)
5. Deploy (menit)
Total: 1-2 hari

Bedanya bukan cuma kecepatan, **prosesnya berbeda secara struktural.**

## Contoh Founderplus

Vault Founderplus adalah contoh AI-first:

```mermaid
graph LR
    A["Tim input ke raw/"] --> B["Agent ingest + sort"]
    B --> C["Agent compile wiki/"]
    C --> D["Agent evaluate quality"]
    D --> E{"Score naik?"}
    E -- Ya --> F["git commit"]
    E -- Tidak --> G["git revert"]
    F --> H["Manusia review"]
    G --> C
```

Tim tidak "pakai AI untuk edit markdown." **AI yang maintain knowledge base, manusia yang review dan kasih arahan.** Itu perbedaan fundamental.

Kalau ini masih AI-assisted, prosesnya akan: manusia tulis wiki → AI bantu koreksi grammar → manusia commit. Proses lama, cuma ditambah AI sebagai spell-checker glorified.

## Self-assessment checklist

Nilai tim kamu (0-4):

| # | Pertanyaan | Skor |
|---|-----------|------|
| 1 | Apakah ada context file (CLAUDE.md, skill files) yang terus di-improve? | 0-1 |
| 2 | Apakah ada evaluasi otomatis untuk output AI? | 0-1 |
| 3 | Apakah proses kerja sudah didesain ulang (bukan cuma ditambah AI)? | 0-1 |
| 4 | Apakah AI menghasilkan output yang langsung bisa di-deploy/commit? | 0-1 |

- **0-1**: AI-assisted. AI sebagai tool bantu, proses belum berubah.
- **2-3**: Transisi. Beberapa proses sudah AI-first, beberapa belum.
- **4**: AI-first. Proses didesain untuk AI sebagai builder utama.

## Pesan utama

AI-assisted itu bukan salah. Itu langkah awal yang wajar. Tapi kalau kamu berhenti di situ, kamu kehilangan 80% value dari AI.

Langkah dari assisted ke first bukan soal tools yang lebih canggih, tapi soal **keberanian mendesain ulang cara kerja.**

---
