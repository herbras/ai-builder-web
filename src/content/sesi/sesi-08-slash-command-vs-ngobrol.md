---
sesi: 8
title: "Slash Command vs Ngobrol Biasa"
bagian: cara-kerja
summary: "Slash Command vs Ngobrol Biasa: kapan pakai yang mana"
hasSlides: true
---
## Kapan pakai slash command?

![Pilih jalan: tombol pintas siap pakai vs ngobrol terbuka](/lessons/sesi/sesi-08-slash-command-vs-ngobrol.svg)

| Situasi | Pakai | Contoh |
|---------|-------|--------|
| Task yang sudah ada skill-nya | `/slash-command` | `/catat`, `/compile`, `/skor` |
| Task unik, sekali jalan | Ngobrol biasa | "Tolong cari semua file yang belum ada frontmatter" |
| Task berulang yang belum ada skill | Ngobrol, lalu minta dibuatkan skill | "Buatin skill untuk ini" |

## Kenapa bedanya penting?

**Slash command** = skill dimuat otomatis. Agent sudah tahu prosedur, template, dan aturan. Hasilnya konsisten.

**Ngobrol biasa** = agent pakai pengetahuan umum + context file. Lebih fleksibel tapi hasilnya bervariasi.

## Contoh praktis

```
# Slash command: konsisten, cepat
/catat Ibrahim deploy fitur checkout baru ke production

# Ngobrol biasa: fleksibel, butuh lebih banyak konteks
Tolong cek semua changelog product bulan ini, 
rangkum mana yang sudah masuk wiki dan mana yang belum
```

## Tips

Sebelum menulis prompt panjang, cek dulu: **sudah ada skill-nya belum?** Ketik `/skills` untuk lihat daftar skill yang tersedia.

---
