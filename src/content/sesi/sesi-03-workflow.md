---
sesi: 3
title: "Workflow: Urutan Langkah yang Terstruktur"
bagian: fondasi
summary: "Workflow: Urutan Langkah yang Terstruktur"
hasSlides: true
videoUrl: "https://www.youtube.com/watch?v=MpbYkUuKUjE"
---
## Definisi

Workflow adalah **urutan langkah yang sudah ditentukan**, di mana setiap langkah menghasilkan output yang menjadi input langkah berikutnya. Workflow bersifat **deterministik**. Kalau input sama, hasilnya (harusnya) sama.

![Workflow itu kayak ban berjalan: tiap stasiun mengolah lalu mengoper ke stasiun berikutnya, urut dari kiri ke kanan](/lessons/sesi/sesi-03-workflow.svg)

## Perbedaan dengan agent

|                   | Workflow                                        | Agent                                                 |
| ----------------- | ----------------------------------------------- | ----------------------------------------------------- |
| **Kontrol**       | Manusia/sistem menentukan semua langkah         | Agent memutuskan langkah selanjutnya                  |
| **Fleksibilitas** | Rigid. ikut urutan                              | Adaptif, bisa skip, mundur, atau coba pendekatan lain |
| **Kapan pakai**   | Task yang well-defined dan repetitif            | Task yang ambigu atau butuh judgment                  |
| **Risiko**        | Gagal jika ada langkah yang tidak sesuai asumsi | Bisa "hallucinate" atau menyimpang                    |

## Contoh workflow di Founderplus

**Ratchet Loop (`/compile`)** adalah workflow 5 langkah:

```mermaid
graph LR
    A["Kumpulkan data"] --> B["Susun jadi wiki"] --> C["Nilai kualitas"] --> D["Perbaiki gap"] --> E{"Skor naik?"}
    E -- "Ya → simpan" --> F["git commit"]
    E -- "Tidak → batalkan" --> G["git revert"]
    F --> A
    G --> A
```

Setiap langkah punya input/output yang jelas:

| Langkah | Bahasa teknis | Artinya |
|---------|--------------|---------|
| 1 | Ingest | **Kumpulkan**. scan data mentah dari `raw/inbox/`, tag, sortir |
| 2 | Compile | **Susun**. generate/update wiki: changelog, timeline, divisi |
| 3 | Evaluate | **Nilai**. skor kualitas wiki 0-100 berdasar 10 kriteria |
| 4 | Enhance | **Perbaiki**. isi gap, fix inkonsistensi, tambah cross-link |
| 5 | Ratchet | **Simpan/buang**. skor naik? commit. Skor turun? revert |

Agent tidak diminta "pikirkan apa yang harus dilakukan", dia *diberitahu* urutannya.

## Kapan pakai workflow vs agent?

**Pakai workflow** kalau:
- Langkah-langkahnya sudah jelas dan berulang
- Kamu butuh hasil yang konsisten dan bisa diaudit
- Error handling cukup dengan retry atau fallback sederhana

**Pakai agent** kalau:
- Task-nya ambigu atau bervariasi tiap kali
- Butuh judgment call di tengah jalan
- Interaksi dengan environment yang tidak predictable

---
