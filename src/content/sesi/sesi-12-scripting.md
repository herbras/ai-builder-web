---
sesi: 12
title: "Mengapa Scripting Itu Penting"
bagian: tools
summary: "Mengapa Scripting Itu Penting: batch vs sequential"
hasSlides: true
---
## Problem: prompt saja tidak cukup

Bayangkan kamu minta AI: "tolong review semua PR di repo ini, cek yang gagal CI, dan buat summary." Tanpa scripting, AI harus:
- Mengetik satu per satu command
- Menunggu output
- Mengetik command berikutnya
- Repeat...

Ini lambat, mahal (banyak token), dan rentan error.

![Daripada angkut satu-satu, dorong semua sekaligus pakai script](/lessons/sesi/sesi-12-scripting.svg)

## Solusi: scripting = batch operation

Daripada jalankan command terminal satu per satu, minta agent **tulis script yang mengerjakan semuanya sekaligus**. Contoh: "Tulis script Python untuk rename semua `.jpeg` jadi `.jpg` dan jalankan", lebih murah dan cepat daripada rename satu per satu.

## Kenapa scripting penting untuk agentic AI?

| Aspek           | Tanpa Script                          | Dengan Script                        |
| --------------- | ------------------------------------- | ------------------------------------ |
| **Token cost**  | Tinggi. Setiap command = request baru | Rendah, satu script, satu execution  |
| **Speed**       | Lambat. sequential, satu per satu     | Cepat. batch, paralel                |
| **Reliability** | Rentan. Agent bisa lupa langkah       | Solid. Semua langkah ada di script   |
| **Reusability** | Tidak ada. prompt hilang setelah sesi | Ada. script bisa disimpan jadi skill |
| **Debugging**   | Sulit. harus trace percakapan         | Mudah. baca script, jalankan ulang   |

## Best practices dari Hermes Agent

1. **Be specific**, "Fix the TypeError in `api/handlers.py` on line 47" lebih baik dari "fix the code"
2. **Provide context up front**, Front-load detail: file paths, error messages, expected behavior
3. **Use context files**, Simpan instruksi berulang di file konfigurasi (CLAUDE.md, AGENTS.md) agar tidak perlu diulang
4. **Let the agent use its tools**, Jangan micro-manage setiap langkah; biarkan agent explore dan iterate
5. **Create skills for repeated tasks**, Kalau task butuh 5+ langkah dan akan diulang, jadikan skill

## Scripting dalam konteks Founderplus

Vault kita sudah menerapkan ini:
- **`program.md`** = script konseptual untuk ratchet loop
- **Skill files** = setiap `/slash-command` punya SKILL.md yang menginstruksikan agent
- **Hooks** = script yang otomatis jalan saat event tertentu (misal: RTK hook untuk token optimization)

---
