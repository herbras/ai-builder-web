---
sesi: 4
title: "Agent: Entitas Otonom yang Bisa Memutuskan"
bagian: fondasi
summary: "Agent: Entitas Otonom yang Bisa Memutuskan"
hasSlides: true
videoUrl: "https://www.youtube.com/watch?v=ktCF3RZcpDI"
---
## Definisi

Agent adalah **konfigurasi yang bisa dipakai ulang** untuk mendefinisikan kepribadian dan kemampuan AI. Isinya: model (otak), system prompt (aturan dasar), tools (kemampuan), skills (keahlian), dan koneksi ke layanan luar. Sekali dibuat, bisa dipakai berulang kali di banyak sesi.

![Agent sebagai dirijen yang mengatur tim robot kecil](/lessons/sesi/sesi-04-agent.svg)

## Anatomi sebuah agent

```
Agent
├── model          ← Otak: claude-sonnet-4-6, claude-opus-4-6, dll
├── system prompt  ← Kepribadian dan aturan dasar
├── tools          ← Kemampuan: baca file, jalankan kode, browsing
├── skills         ← Keahlian domain-specific
├── mcp_servers    ← Koneksi ke layanan eksternal
└── callable_agents ← Agent lain yang bisa dipanggil (multi-agent)
```

## Apa yang membuat agent berbeda dari chatbot biasa?

| Kemampuan | Chatbot | Agent |
|-----------|---------|-------|
| Menjawab pertanyaan | Ya | Ya |
| Menggunakan tools (file, terminal, API) | Tidak | Ya |
| Memutuskan langkah selanjutnya sendiri | Tidak | Ya |
| Iterasi sampai berhasil | Tidak | Ya |
| Belajar dari error (dalam sesi) | Tidak | Ya |
| Memanggil agent lain | Tidak | Ya |

## Agent lifecycle

| Tahap | Apa yang terjadi |
|-------|-----------------|
| **Create** | Definisikan nama, model, system prompt, tools, skills |
| **Session** | Mulai percakapan. Agent bekerja berdasar konfigurasi |
| **Update** | Ubah konfigurasi → versi baru otomatis tercipta |
| **Archive** | Agent jadi read-only, sesi existing tetap jalan |

## Multi-agent orchestration

Agent bisa memanggil agent lain. Contoh:
- **Research agent** → kumpulkan data dari web
- **Writing agent** → tulis artikel berdasar data
- **Review agent** → evaluasi kualitas output

Ini disebut **callable agents**. Setiap agent fokus ke satu keahlian, lalu dikoordinasi oleh agent utama.

---
