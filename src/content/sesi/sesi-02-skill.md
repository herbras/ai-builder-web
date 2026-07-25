---
sesi: 2
title: "Skill: Keahlian Spesifik yang Bisa Dipanggil"
bagian: fondasi
summary: "Skill: Keahlian Spesifik yang Bisa Dipanggil"
hasSlides: true
videoUrl: "https://www.youtube.com/watch?v=MAp1wV5VSCA"
---
## Definisi

Skill adalah **paket instruksi + resource** yang membuat AI agent jadi spesialis di satu domain. Tanpa skill, agent hanya tahu pengetahuan umum. Dengan skill, agent tahu cara kerja *spesifik* timmu.

![Robot generalis berubah jadi spesialis begitu dikasih satu skill](/lessons/sesi/sesi-02-skill.svg)

## Cara kerja (arsitektur)

Skill itu **folder berisi instruksi + kode + contoh** yang bikin AI jadi "ahli" di bidang tertentu, kayak buku onboarding yang kamu kasih ke karyawan baru. Tanpa skill, AI cuma tahu pengetahuan umum. Dengan skill, AI tahu cara kerja spesifik timmu.

Secara teknis, isi folder skill:

```
my-skill/
├── SKILL.md          ← Instruksi utama (dibaca saat skill dipanggil)
├── templates/        ← File referensi (dibaca on-demand)
├── scripts/          ← Kode yang bisa dijalankan
└── examples/         ← Contoh input/output
```

## Tiga level loading (progressive disclosure)

Skill tidak langsung memuat semua isinya ke memori. Ada tiga tahap:

| Level | Apa yang dimuat | Kapan |
|-------|----------------|-------|
| **1. Metadata** | Nama + deskripsi skill | Selalu. Agent tahu skill ini ada |
| **2. Instructions** | Isi `SKILL.md` | Saat skill dipanggil/trigger |
| **3. Resources** | File tambahan, script, template | Saat instruksi merujuk file tersebut |

Ini penting karena **menghemat token**. Agent tidak perlu memuat 50 halaman panduan kalau yang dibutuhkan hanya 1 prosedur.

## Contoh nyata di Founderplus

Vault kita punya skill seperti:
- `/catat`: tahu cara format frontmatter YAML, simpan ke `raw/inbox/`
- `/compile`: tahu 5-step ratchet loop (ingest → compile → evaluate → enhance → ratchet)
- `/skor`: tahu cara update progress OKR individual
- `/slide-presentasi`: tahu cara generate slide HTML dari brief

Setiap skill punya **trigger condition**, kapan dia aktif. Skill yang baik punya trigger yang spesifik (aktif saat tepat, diam saat tidak relevan).

## Skill vs Prompt

| | Prompt | Skill |
|---|--------|-------|
| **Durasi** | Sekali pakai, satu percakapan | Persisten, bisa dipanggil ulang kapan saja |
| **Kompleksitas** | Instruksi sederhana | Multi-file dengan code, template, contoh |
| **Loading** | Seluruhnya dimuat di awal | Progressive. dimuat bertahap sesuai kebutuhan |
| **Reusability** | Copy-paste manual | Panggil dengan `/nama-skill` |

---
