---
sesi: 7
title: "Context File: Catatan untuk Asisten Baru"
bagian: cara-kerja
summary: "Context File: Catatan untuk Asisten Baru"
hasSlides: true
---
> Sumber: [Hermes Agent, Tips](https://hermes-agent.nousresearch.com/docs/guides/tips), [Anthropic, Agent Skills](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)

---

## Analogi

Bayangkan kamu punya asisten baru setiap hari. Setiap pagi, kamu harus menjelaskan ulang:
- "Kita pakai format tanggal YYYY-MM-DD"
- "Bahasa Indonesia, kecuali istilah teknis"
- "Jangan hapus data, hanya append"

**Context file** adalah catatan yang kamu tulis **sekali**, dan asisten baru itu **selalu baca** sebelum mulai kerja.

![Asisten baru baca catatan dulu sebelum mulai kerja](/lessons/sesi/sesi-07-context-file.svg)

## Jenis context file

| File | Platform | Fungsi |
|------|----------|--------|
| `CLAUDE.md` | Claude Code | Instruksi project-level. aturan, konvensi, struktur |
| `AGENTS.md` | Hermes Agent | Sama seperti CLAUDE.md, untuk Hermes |
| `SOUL.md` | Hermes Agent | Kepribadian agent (terse? formal? casual?) |
| `.cursorrules` | Cursor | Konvensi coding, Hermes juga bisa baca ini |

## Contoh CLAUDE.md Founderplus

CLAUDE.md vault kita berisi:
- **Konteks perusahaan**: Founderplus, edtech + SaaS, 20 orang, 5 bidang
- **Data flow**: raw/ → wiki/ → output/
- **Aturan wajib**: jangan hapus data, jangan fabricate, bahasa Indonesia
- **Frontmatter spec**: minimum field yang harus ada di setiap file
- **Slash commands**: daftar command dan fungsinya

Tanpa file ini, agent harus dituntun ulang setiap sesi. Dengan file ini, agent langsung tahu konteks dan aturan.

## Tips menulis context file yang efektif

Tips:

1. **Singkat dan fokus**, tulis aturan, bukan cerita. Setiap karakter = token
2. **Update berkala**, context file yang outdated lebih buruk dari tidak ada
3. **Prioritaskan**, taruh aturan terpenting di atas, detail di bawah
4. **Jangan duplikasi**. Kalau sudah ada di code/config, tidak perlu tulis lagi

---
