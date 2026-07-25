---
sesi: 11
title: "Feedback Loop Manusia-Agent"
bagian: cara-kerja
summary: "Feedback Loop Manusia-Agent: 3 jenis feedback efektif"
hasSlides: true
---
> Sumber: [Hermes Agent, Tips](https://hermes-agent.nousresearch.com/docs/guides/tips), Tutorial: Feedback Loops

---

## Kenapa feedback penting?

Agent belajar **dalam sesi** dari feedback kamu. Tapi kualitas feedback menentukan kualitas adaptasi.

![Kamu dan agent saling oper masukan sampai hasilnya makin rapi](/lessons/sesi/sesi-11-feedback-loop.svg)

## Feedback buruk vs bagus

| Buruk | Bagus | Kenapa beda? |
|-------|-------|-------------|
| "Salah" | "Salah. harusnya pakai format IDR, bukan USD" | Spesifik: apa yang salah + koreksi |
| "Bukan gitu" | "Bukan gitu. file KPI disimpan di `metrics/`, bukan `wiki/kpi/`" | Actionable: path yang benar |
| "Oke" | "Oke, formatnya sudah benar. Selanjutnya pakai format ini terus ya" | Reinforcement: konfirmasi + instruksi persist |
| "Bagus" | "Bagus. cara kamu cross-link ke OKR itu tepat, terus lakukan itu untuk semua changelog" | Reinforcement spesifik: apa yang bagus + kapan ulangi |

## Tiga jenis feedback

**1. Koreksi**, "Yang benar adalah X, bukan Y"
- Sertakan **apa yang salah** dan **apa yang benar**
- Kalau bisa, jelaskan **kenapa**. Agent akan generalisasi ke kasus serupa

**2. Reinforcement**, "Ini sudah tepat, lanjutkan"
- Setelah sesi produktif, bilang "ingat ini untuk lain kali". Agent akan simpan pelajarannya
- Jangan ragu bilang "ini bagus". Agent perlu tahu mana pendekatan yang benar, bukan hanya mana yang salah

**3. Redirect**, "Stop, ganti pendekatan"
- Tekan Ctrl+C sekali untuk interupsi agent, lalu ketik pesan baru untuk mengalihkan arah
- Lebih baik interupsi cepat daripada biarkan agent selesai lalu bilang "bukan ini"

## Tips membangun feedback loop yang efektif

1. **Koreksi di awal, bukan di akhir**, jangan tunggu agent selesai kalau arahnya sudah salah
2. **Minta agent simpan pembelajaran**, "Remember this for next time" atau minta update CLAUDE.md
3. **Review output, bukan proses**, fokus ke hasil, bukan bagaimana agent sampai ke sana
4. **Konsisten**. Kalau sudah bilang "pakai format X", jangan berubah-ubah tanpa penjelasan

---
