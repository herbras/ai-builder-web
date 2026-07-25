---
sesi: 14
title: "Studi Kasus: Karpathy's AutoResearch"
bagian: tools
summary: "Studi Kasus: Karpathy's AutoResearch (ratchet mechanism, 700 eksperimen)"
hasSlides: true
---
> Sumber: [Karpathy's Autoresearch Explained](https://datasciencedojo.com/blog/karpathy-autoresearch-explained/) (Data Science Dojo), [autoresearch repo](https://github.com/karpathy/autoresearch) (GitHub, 26.000+ stars)

---

## Kenapa ini penting?

Andrej Karpathy (mantan Director of AI di Tesla, co-founder OpenAI) merilis **autoresearch**, sebuah repo kecil (630 baris kode) yang membuktikan bahwa AI agent bisa melakukan riset ML secara otonom semalaman. Repo ini merangkum semua konsep yang sudah kita pelajari di course ini: **skill, workflow, agent, scripting, context file, feedback loop, dan ratchet mechanism**, semuanya dalam satu proyek nyata.

![Roda ratchet yang cuma bisa muter satu arah, naik tangga selangkah demi selangkah](/lessons/sesi/sesi-14-autoresearch.svg)

## Apa yang dilakukan AutoResearch?

AutoResearch mengotomasi **research loop**, siklus di mana researcher:
1. Punya hipotesis
2. Edit kode
3. Jalankan training
4. Cek hasil
5. Putuskan: keep atau buang?
6. Ulangi

Seorang researcher bisa melakukan 8-10 siklus per hari. AutoResearch melakukan **ratusan siklus semalaman**, tanpa istirahat, tanpa kehilangan fokus.

## Tiga file. Itu saja

Seluruh sistem hanya terdiri dari tiga file:

```
autoresearch/
├── program.md   ← Instruksi untuk agent (ditulis manusia, dalam Markdown)
├── train.py     ← Kode training model (diedit oleh agent)
└── eval.py      ← Fungsi evaluasi (TIDAK boleh diedit agent)
```

| File | Siapa yang edit | Fungsi |
|------|----------------|--------|
| `program.md` | **Manusia** | Context file / skill. instruksi riset dalam bahasa Inggris biasa |
| `train.py` | **Agent** | Kode model, optimizer, training loop. Semua boleh dieksperimen |
| `eval.py` | **Tidak boleh diedit** | Fungsi scoring. menghasilkan angka objektif untuk setiap eksperimen |

Perhatikan: **manusia menulis instruksi, agent menulis kode.** Ini persis pola Skill yang kita pelajari di awal.

## program.md = Skill dalam bentuk paling murni

Kamu **tidak menyentuh file Python** seperti biasa. Sebaliknya, kamu "memprogram" file `program.md`, instruksi dalam Markdown yang memberikan konteks ke AI agent.

`program.md` berisi:
- **Tujuan riset**: apa yang ingin dicapai
- **Batasan**: apa yang TIDAK boleh dilakukan
- **Strategi eksperimen**: jenis perubahan apa yang boleh dicoba
- **Edge case handling**: apa yang harus dilakukan kalau error

Karpathy menyebutnya "memprogram organisasi riset dalam Markdown", kamu tidak menulis kode lagi, kamu **menulis instruksi** dalam bahasa manusia.

## Ratchet mechanism, hanya simpan yang lebih baik

Ini adalah workflow inti AutoResearch, dan juga workflow yang diadaptasi vault Founderplus:

```mermaid
graph TD
    A["1. Baca program.md"] --> B["2. Edit train.py\n(hipotesis baru)"]
    B --> C["3. Jalankan training\n(5 menit)"]
    C --> D["4. Jalankan eval\n→ dapat skor"]
    D --> E{"5. Bandingkan\ndengan skor terbaik"}
    E -- "Lebih baik" --> F["git commit ✅"]
    E -- "Lebih buruk" --> G["git revert ❌"]
    E -- "Error" --> H["Baca log, coba fix"]
    F --> A
    G --> A
    H --> B
```

**Ratchet** = sekrup yang hanya bisa berputar satu arah. Skor hanya boleh naik, tidak boleh turun. Kalau eksperimen gagal, kode dikembalikan ke versi terakhir yang berhasil.

## Constraint sebagai desain, bukan batasan

Setiap batasan **menutup satu jenis kegagalan**. Tanpa kunci evaluasi, agent bisa saja mengubah cara scoring supaya "terlihat" membaik padahal sebenarnya tidak.

Batasan yang diterapkan:

| Constraint | Kenapa ada |
|-----------|-----------|
| Agent tidak boleh edit `eval.py` | Mencegah agent "curang" dengan mengubah cara scoring |
| Training hanya 5 menit | Membuat eksperimen cepat dan comparable |
| Tidak boleh install package baru | Mencegah dependency yang tidak terkontrol |
| Simplicity criterion | Perbaikan kecil yang menambah 50 baris kode kusut tidak layak disimpan |

**Insight:** Constraint yang baik bukan hambatan, mereka **mencegah kegagalan yang sudah diprediksi.**

## Hasil nyata

**Karpathy sendiri** menjalankan AutoResearch pada nanochat (codebase GPT-2 yang sudah dia optimasi sendiri selama berbulan-bulan):
- 700 eksperimen dalam 2 hari
- Ditemukan ~20 perbaikan genuine
- Training time turun dari 2,02 jam → 1,80 jam (**11% speedup**)
- Agent bahkan menemukan bug di kode Karpathy yang terlewat selama berbulan-bulan

**Shopify CEO** menjalankan semalaman → model yang dihasilkan outperform baseline yang di-tune manual.

## Koneksi ke konsep yang sudah kita pelajari

| Konsep Course | Implementasi di AutoResearch |
|--------------|------------------------------|
| **Skill** | `program.md`. instruksi riset dalam Markdown |
| **Workflow** | Experiment loop 6 langkah yang berulang |
| **Agent** | Coding agent (Claude/Codex) yang menjalankan loop |
| **Context file** | `program.md` dibaca setiap siklus. Agent selalu ingat aturan |
| **Scripting** | `train.py` = script batch, bukan command satu per satu |
| **Feedback loop** | Skor eval → agent belajar mana yang berhasil/gagal |
| **Ratchet** | Git commit/revert berdasar skor, hanya simpan improvement |
| **Jangan micro-manage** | Manusia tulis tujuan, agent putuskan cara mencapainya |
| **Constraint** | eval.py terkunci, 5 menit budget, simplicity criterion |

## Adaptasi di Founderplus

Vault kita mengadaptasi pola yang sama untuk knowledge management:

| AutoResearch | Founderplus Vault |
|-------------|-------------------|
| `program.md` → instruksi riset | `program.md` → instruksi ratchet loop |
| `train.py` → kode model (agent edit) | `wiki/` → knowledge base (agent maintain) |
| `eval.py` → scoring function | `evaluate.md` → 10 kriteria wiki quality |
| val_bpb score | Wiki health score 0-100 |
| Git commit jika lebih baik | Git commit jika score naik |
| Git revert jika lebih buruk | Git revert jika score turun |

Prinsip yang sama: **tulis instruksi sekali, biarkan agent iterate, hanya simpan yang lebih baik.**

## Pelajaran utama

1. **Manusia = research director, bukan researcher**, kamu menulis arah, bukan kode
2. **Markdown > Python**, artifact terpenting bukan kode training, tapi instruksi (`program.md`)
3. **Constraint = fitur**, batasan yang tepat membuat agent lebih efektif, bukan lebih terbatas
4. **Ratchet = safety net**, eksperimen boleh gagal, tapi progress tidak boleh mundur
5. **Volume beats perfection**, 700 eksperimen cepat > 10 eksperimen sempurna

---
