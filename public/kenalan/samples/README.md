# Slot Visual untuk Kurikulum Kenalan

Folder ini buat sample output yang di-generate user sebelum live session. Convention naming:

## Hero Image per Sesi

Letakkan di `/public/kenalan/`:

- `sesi-00.jpeg` — Sesi 0 (AI Itu Apa, Beneran)
- `sesi-01.jpeg` — Sesi 1 (Cara Ngomong)
- `sesi-02.jpeg` — Sesi 2 (Prompt Gambar)
- `sesi-03.jpeg` — Sesi 3 (Prompt Video)
- `sesi-04.jpeg` — Sesi 4 (Cakrawala Baru)

Aspect ratio: 16:9 atau 21:9 (cinematic letterbox). Style mengikuti Sarbeh visual identity: manga noir meets space western, ember orange accent, atmospheric.

## Sample Output Inline

Letakkan di `/public/kenalan/samples/`:

### Sesi 2 — Prompt Gambar

- `s2-anatomi.jpg` — anatomi infografis (style 1)
- `s2-blueprint.jpg` — blueprint product (style 3)
- `s2-periodic.jpg` — tabel periodik (style 4)
- `s2-vintage-poster.jpg` — vintage travel poster (style 9)
- `s2-iteration-1-to-5.jpg` — grid 5 iterasi dari topik yang sama

### Sesi 3 — Prompt Video

- `s3-low-motion-loop.mp4` — contoh low motion loop 5 detik
- `s3-camera-pan.mp4` — contoh camera pan 5 detik
- `s3-subject-movement.mp4` — contoh subject movement 5 detik
- `s3-stitched-15s.mp4` — 3 klip 5 detik di-stitch jadi 15 detik

### Sesi 4 — Carousel Personal

- `s4-level1-mentah.jpg` — carousel mentah (generic)
- `s4-level2-brand.jpg` — carousel dengan brand system
- `s4-level3-custom.jpg` — carousel dengan custom visual

## Cara Generate

Pakai workflow yang diajarin di kurikulum:

- Gambar: Nano Banana via Higgsfield, atau ChatGPT Image 2.0
- Video: Higgsfield image-to-video, low motion
- Brand asset: 3 warna hex + 2 font + 3 kata sifat
