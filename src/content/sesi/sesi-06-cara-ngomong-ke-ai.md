---
sesi: 6
title: "Cara Ngomong ke AI Agent"
bagian: cara-kerja
summary: "Cara Ngomong ke AI Agent: 5 prinsip prompting efektif"
hasSlides: true
---
> Sumber: [Anthropic, Prompting Best Practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices), [Hermes Agent, Tips & Best Practices](https://hermes-agent.nousresearch.com/docs/guides/tips)

---

## Aturan emas

Anggap AI itu **karyawan baru yang sangat pintar tapi belum tahu aturan dan cara kerja timmu**. Semakin jelas kamu jelaskan maunya, semakin bagus hasilnya.

![Kasih instruksi yang jelas ke AI, kayak nyerahin blueprint rapi ke karyawan baru](/lessons/sesi/sesi-06-cara-ngomong-ke-ai.svg)

Tes sederhana: **tunjukkan prompt kamu ke rekan kerja yang tidak tahu konteksnya**. Kalau dia bingung, AI juga akan bingung.

## Contoh buruk vs bagus

| Buruk | Bagus | Kenapa beda? |
|-------|-------|-------------|
| "Fix the code" | "Fix the TypeError di `api/handlers.py` line 47. fungsi `process_request()` menerima `None` dari `parse_body()`" | Spesifik: file, line, error type, root cause |
| "Buatin laporan" | "Buat laporan penjualan Q2 2026 dalam format tabel Markdown, kolom: produk, revenue, growth vs Q1" | Jelas: periode, format, kolom yang diinginkan |
| "Cek OKR" | "Cek OKR product Q2 2026, fokus KR yang statusnya at-risk atau off-track" | Terarah: divisi, quarter, filter status |
| "Tolong perbaiki" | "File `wiki/kpi/2026-Q2.md` ada frontmatter yang salah. `date_updated` masih pakai format lama YYYY/MM/DD, harusnya YYYY-MM-DD" | Actionable: file path, masalah spesifik, expected format |

## Lima prinsip prompting efektif

**1. Spesifik, bukan vague**

Prompt yang samar = hasil yang samar. Semakin banyak konteks di depan, semakin sedikit bolak-balik klarifikasi.

**2. Front-load context**

Letakkan informasi penting di awal pesan, bukan di akhir. Sertakan:
- File path yang relevan
- Error message lengkap (copy-paste, jangan parafrase)
- Expected behavior vs actual behavior

**3. Gunakan struktur**

Untuk instruksi kompleks, **pisahkan bagian-bagiannya** supaya AI tidak salah tangkap:

```
Konteks: [jelaskan situasi]
Task: [apa yang harus dilakukan]
Format output: [bagaimana hasilnya harus terlihat]
Batasan: [apa yang TIDAK boleh dilakukan]
```

**4. Beri contoh (few-shot)**

Contoh lebih powerful dari penjelasan panjang. Daripada jelaskan format yang diinginkan, **tunjukkan satu contoh**, idealnya 3-5 contoh untuk hasil terbaik.

**5. Jelaskan "kenapa"**

Bukan cuma "lakukan X" tapi "lakukan X **karena** Y, **supaya** Z". Agent yang paham alasan akan membuat keputusan lebih baik di situasi yang tidak terduga.

---
