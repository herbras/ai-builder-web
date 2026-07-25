---
sesi: 10
title: "Jangan Micro-Manage Agent"
bagian: cara-kerja
summary: "Jangan Micro-Manage Agent: kasih tujuan, biarkan explore"
hasSlides: true
---
> Sumber: [Hermes Agent, Tips](https://hermes-agent.nousresearch.com/docs/guides/tips), [Anthropic, Prompting Best Practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)

![Kasih tujuan, biarkan agent cari jalannya sendiri](/lessons/sesi/sesi-10-jangan-micro-manage.svg)

---

## Anti-pattern: diktein setiap langkah

```
# Jangan begini:
"Buka file wiki/kpi/2026-Q2.md, 
 lalu cari baris yang ada tulisan 'growth', 
 lalu ganti angka 0.3 jadi 0.5, 
 lalu save"
```

Ini membuat agent jadi "copy-paste executor", tidak memanfaatkan kemampuannya untuk explore, validasi, dan memutuskan.

## Better: kasih tujuan, biarkan agent explore

```
# Lebih baik begini:
"Update skor KPI growth di Q2 2026 dari 0.3 ke 0.5, 
 pastikan frontmatter date_updated juga diperbarui"
```

Agent akan: menemukan file yang tepat, memverifikasi data saat ini, melakukan perubahan, dan mengupdate metadata, semuanya sendiri.

Jangan tuntun setiap langkah. Bilang "cari dan perbaiki test yang gagal", bukan "buka file X, lihat baris 42, lalu..." Agent punya kemampuan cari file, akses terminal, dan jalankan kode, biarkan dia explore sendiri.

## Dua mode agent

**Mode proaktif** (default untuk coding agent):
Langsung kerjakan perubahan, bukan cuma menyarankan. Kalau niat user kurang jelas, agent menebak aksi paling berguna dan langsung jalan.

**Mode konservatif** (untuk review/research):
Kalau niat user ambigu, agent memberikan informasi dan rekomendasi dulu, baru bertindak kalau diminta.

## Kapan micro-manage boleh?

- Saat hasilnya **harus persis** (template surat, format legal)
- Saat agent sudah **salah 2x** di area yang sama
- Saat kamu mau **mengajarkan** pattern baru ke agent (minta dia simpan sebagai skill setelahnya)

---
