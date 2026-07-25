---
sesi: 13
title: "RTK: Best Practice Token Optimization"
bagian: tools
summary: "RTK: Best Practice Token Optimization (48,7% savings)"
hasSlides: true
---
## Apa itu RTK?

**RTK (Rust Token Killer)** adalah CLI proxy yang ditulis di Rust, dirancang untuk menghemat token saat berinteraksi dengan AI coding agent. RTK bekerja sebagai "filter" antara agent dan command output.

![Output berantakan masuk, yang keluar cuma yang penting, sisanya hemat token dan biaya](/lessons/sesi/sesi-13-rtk.svg)

## Problem yang diselesaikan

Setiap kali AI agent menjalankan command (misal `git status`, `ls -la`, `grep`), output-nya dikonsumsi sebagai token. Banyak output ini berisi informasi yang **tidak relevan** untuk task yang sedang dikerjakan, noise yang membuang token (dan uang).

Contoh:
- `ls -la` menampilkan permission, owner, date: padahal agent biasanya cuma butuh nama file
- `git diff` menampilkan full context: padahal agent mungkin cuma butuh changed lines
- `curl` menampilkan full HTML: padahal agent cuma butuh content tertentu

## Cara kerja RTK

```mermaid
graph TD
    A["Agent mengetik: git status"] --> B["Hook intercept:\ngit status → rtk git status"]
    B --> C["RTK filter:\nbuang noise, pertahankan info esensial"]
    C --> D["Agent terima:\noutput yang sudah dioptimasi\n(lebih sedikit token)"]
```

RTK bekerja **transparan** via hook. Agent tidak perlu tahu RTK ada. Setiap command biasa otomatis di-rewrite menjadi `rtk <command>`.

## Hasil nyata di Founderplus

Data dari `rtk gain` (vault ini):

| Metrik | Nilai |
|--------|-------|
| Total commands diproses | 1.081 |
| Token input | 1,6 juta |
| Token output | 847.700 |
| **Token yang dihemat** | **803.200 (48,7%)** |
| Total execution time | 9 menit 39 detik |

**Hampir setengah dari semua token dihemat**. Ini langsung berdampak ke biaya operasional.

## Top savings by command

| Command | Count | Token Saved | Avg Savings |
|---------|-------|-------------|-------------|
| `curl` (web fetch) | 2 | 246.700 | 100% |
| `ls -la` | 31 | 118.300 | 49,5% |
| `read` (file) | 72 | 85.500 | 13,8% |
| `git diff` | 5 | 63.200 | 59% |
| `grep` | 52 | 12.900 | 39,9% |

## Kenapa ini best practice?

1. **Cost reduction**, 48,7% token savings = hampir separuh biaya hilang
2. **Zero overhead**, hook-based, agent tidak perlu berubah
3. **Speed**, output lebih kecil = response lebih cepat
4. **Focus**. Agent terima informasi yang relevan saja, kurang noise = keputusan lebih baik

## Quick commands RTK

```bash
rtk gain              # Lihat analytics token savings
rtk gain --history    # Lihat history per command
rtk discover          # Analisis peluang optimasi yang terlewat
rtk proxy <cmd>       # Jalankan command tanpa filter (debugging)
```

---
