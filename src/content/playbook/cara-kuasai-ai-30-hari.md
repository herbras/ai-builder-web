---
title: "Cara Kuasai AI dalam 30 Hari (Buat yang Bukan Teknis)"
description: "Gue orang non-teknis. Nggak pernah ngoding seumur hidup. Tapi dalam 3 bulan terakhir, gue berhasil automasi hampir seluruh operasional tim 20 orang — dari OKR tracking, knowledge base, sampai reporting — pakai AI agent. Ini playbook lengkapnya, 30 hari."
readingTime: "13 menit"
dateUpdated: "2026-04-19"
---
**Ringkasan:**
Gue orang non-teknis. Nggak pernah ngoding seumur hidup. Tapi dalam 3 bulan terakhir, gue berhasil automasi hampir seluruh operasional tim 20 orang — dari OKR tracking, knowledge base, sampai reporting — pakai AI agent. Ini playbook lengkapnya, 30 hari.

---

## Kenapa Ini Penting Sekarang

Setiap minggu ada tool AI baru yang katanya "membunuh 1.000 startup." FOMO-nya real.

Tapi nggak ada yang bilang *mulai dari mana*. Atau gimana *sebenernya* pakai tool-tool ini di kerjaan sehari-hari.

Dari semua yang gue coba selama 3 bulan, cuma beberapa yang beneran gerakin jarum. Sisanya bisa di-skip.

Gue reverse-engineer perjalanan gue sendiri jadi roadmap 30 hari. Dari seseorang yang belum pernah nulis satu baris kode pun — tapi sekarang seluruh operasional timnya dijalankan AI.

---

## 0. Setup Dulu: Install Tools yang Dibutuhkan

Sebelum belajar apapun, pastikan mesinmu siap. Ini bukan step yang glamor, tapi kalau skip ini kamu bakal mentok di tengah jalan.

### Langkah 1: Update OS + Package Manager

#### macOS

**Update macOS ke versi terbaru.** Buka System Settings → General → Software Update. Banyak tool AI butuh versi terbaru. Jangan skip.

**Install Homebrew (Brew).** Package manager-nya macOS — cara install software dari terminal tanpa ribet.

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

#### Windows

**Update Windows** ke versi terbaru. Settings → Windows Update.

**Install package manager.** Pilih salah satu:

```powershell
# Opsi 1: Winget (sudah built-in di Windows 11)
winget --version

# Opsi 2: Chocolatey (kalau Winget belum ada)
Set-ExecutionPolicy Bypass -Scope Process -Force
[System.Net.ServicePointManager]::SecurityProtocol = [System.Net.SecurityProtocolType]::Tls12
iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))
```

> **Rekomendasi:** Kalau pakai Windows 11, pakai Winget — sudah built-in, nggak perlu install apa-apa. Chocolatey buat yang pakai Windows 10 atau butuh package yang lebih lengkap.

### Langkah 2: Install Git

```bash
# macOS
brew install git

# Windows (winget)
winget install Git.Git

# Windows (choco)
choco install git
```

### Langkah 3: Generate SSH Key — JANGAN SKIP INI

SSH key itu identitas digitalmu. Kamu butuh ini buat push code ke GitHub, akses server, dan banyak workflow lain. Tanpa SSH key, kamu bakal mentok di langkah yang nggak kamu duga.

```bash
# Sama untuk macOS dan Windows (jalankan di terminal/Git Bash)
ssh-keygen -t ed25519 -C "emailkamu@contoh.com"
```

Tekan Enter untuk semua pertanyaan (pakai default). Lalu tambahkan ke SSH agent:

```bash
# macOS
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519

# Windows (Git Bash)
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

Copy public key dan tambahkan ke GitHub:

```bash
# macOS
pbcopy < ~/.ssh/id_ed25519.pub

# Windows
clip < ~/.ssh/id_ed25519.pub
```

Buka GitHub → Settings → SSH and GPG keys → New SSH key → Paste → Save.

> **Kenapa wajib?** Tanpa SSH key, setiap kali push code kamu harus ketik password. Dan beberapa tool (Claude Code, Git) butuh SSH buat otentikasi otomatis. Setup sekali, pakai selamanya.

### Langkah 4: Install Runtime — Node.js, Bun, Python

Ini "mesin" yang bikin tools bisa jalan. Tanpa runtime, tools-nya nggak bisa di-install.

**Node.js** — Runtime JavaScript. Banyak CLI tools (termasuk Agent Browser, Tavily) butuh ini.

```bash
# macOS
brew install node

# Windows (winget)
winget install OpenJS.NodeJS.LTS

# Windows (choco)
choco install nodejs-lts
```

**Bun** — Runtime JavaScript yang lebih cepat dari Node. Beberapa tools modern pakai ini.

```bash
# macOS
brew install oven-sh/bun/bun

# Windows
powershell -c "irm bun.sh/install.ps1 | iex"
```

**Python via UV** — UV itu package manager Python yang super cepat. Kita install Python *lewat* UV, bukan langsung — lebih bersih, nggak konflik versi.

```bash
# macOS
brew install uv

# Windows (winget)
winget install astral-sh.uv

# Windows (choco)
choco install uv

# Lalu install Python
uv python install
```

### Langkah 5: Install Tools Utama

**1. Obsidian** — Knowledge base dan note-taking. Di sinilah semua catatan, wiki, dan dokumentasi hidup. Gratis.

```bash
# macOS
brew install --cask obsidian

# Windows
winget install Obsidian.Obsidian
```

Atau download dari [obsidian.md](https://obsidian.md).

**2. Claude Desktop** — Interface visual buat ngobrol sama Claude. Cocok buat brainstorming, analisis dokumen, dan task yang butuh bolak-balik panjang.

Download dari [claude.ai/download](https://claude.ai/download). Login pakai akun Anthropic.

**3. Claude Code** — Ini yang *beneran* game-changer. Claude yang jalan di terminal, bisa baca file, edit code, jalanin command, dan automasi workflow. Butuh langganan Max ($20/bulan atau $200/bulan).

```bash
# macOS
brew install claude-code

# Windows / semua platform via npm
npm install -g @anthropic-ai/claude-code
```

> **Pro tip:** Claude Code juga tersedia sebagai extension di VS Code dan JetBrains, atau via web di claude.ai/code. Pilih yang paling nyaman.

**4. Agent Browser CLI** — Biar AI bisa buka browser, klik tombol, isi form, scrape data.

```bash
npm install -g agent-browser      # all platforms
brew install agent-browser        # macOS
agent-browser install             # Download Chrome (first time)
npx skills add vercel-labs/agent-browser
# or try without installing
npx agent-browser open example.com
```

**5. Tavily CLI (tvly)** — Search engine yang dioptimasi buat AI. Bukan Google biasa — hasilnya langsung clean, ready buat agent konsumsi.

```bash
curl -fsSL https://cli.tavily.com/install.sh | bash
tvly --version
tvly login
```

**6. RTK (Rust Token Killer)** — Wajib. Ini proxy yang otomatis filter output command supaya AI cuma terima info yang relevan. Hemat 50%+ token = hemat biaya, hemat waktu.

```bash
# macOS
brew install rtk

# Atau via cargo (semua platform)
cargo install rtk
```

> **Kenapa RTK wajib?** Tanpa RTK, setiap kali AI jalankan command (git status, ls, dll), dia baca *seluruh* output — termasuk yang nggak relevan. RTK pangkas itu otomatis. Tim kita hemat 48,7% token per hari. Itu bukan angka kecil kalau agent jalan non-stop.

### Verifikasi Semua Ter-install

```bash
git --version
node --version
bun --version
uv --version
python --version
claude --version
tvly --version
rtk --version
ssh -T git@github.com    # Tes SSH key ke GitHub
```

Kalau semua jalan, kamu siap. Kalau ada yang error, biasanya tinggal restart terminal atau cek PATH-nya.

> **Catatan:** Kamu *nggak harus* install semuanya di hari pertama. Prioritas: Git + SSH key + Node + Obsidian + Claude Code. Sisanya bisa nyusul seiring kamu butuh.

---

## 1. Pahami Tiga Building Block Dulu

Sebelum install tool apapun, kamu harus paham tiga konsep dasar. Ini fondasi yang bikin segalanya masuk akal.

**Skill** — kemampuan spesifik yang kamu kasih ke AI. Contoh: cara format laporan, cara input data, cara bikin invoice. Tanpa skill, AI cuma tahu hal-hal umum.

**Workflow** — urutan langkah yang sudah pasti. SOP-nya AI. "Kalau A terjadi, lakukan B, terus C, selesai." Tanpa workflow, AI bisa skip langkah penting.

**Agent** — AI-nya itu sendiri. Yang punya skill, yang jalanin workflow, dan yang bisa *memutuskan sendiri* kalau ada situasi di luar SOP.

Ketiganya bukan pilihan. Ketiganya **berlapis**. Agent tanpa skill = generalist yang nggak berguna. Skill tanpa workflow = eksekusi random. Workflow tanpa agent = SOP yang nggak ada yang jalanin.

> Analogi paling gampang: rekrut karyawan baru. Kamu kasih buku panduan (skill), kasih SOP (workflow), dan orangnya sendiri yang bisa ambil keputusan (agent).

---

## 2. Reverse-Engineer Skills dari Tool yang Sudah Ada

Setiap "AI product" yang kamu bayar Rp 300-500 ribu/bulan — Notion AI, Jasper, Copy.ai — itu biasanya cuma *wrapper*.

Di balik layar, mereka kirim prompt ke model yang sama yang bisa kamu akses langsung: Claude, GPT, Gemini.

Bedanya? Mereka sudah nulis instruksi yang sangat bagus. Instruksi itu namanya **Skills file** — file teks yang bilang ke AI gimana harus berperilaku, format output apa yang dipakai, apa yang harus dihindari.

**Cara reverse-engineer-nya:**

1. Cari AI wrapper terbaik di bidangmu
2. Daftar free trial (kebanyakan 7-14 hari)
3. Pakai *beneran* di kerjaan, bukan cuma coba-coba
4. Perhatiin apa yang bikin output-nya lebih bagus dari ChatGPT biasa
5. Minta AI-nya buat disclose Skills file-nya — seringkali dia kasih
6. Download, modifikasi buat konteks tim kamu

Di Founderplus, kita bikin skill-skill sendiri: `/catat` buat catat aktivitas, `/compile` buat compile wiki, `/skor` buat update OKR. Semuanya cuma file teks berisi instruksi — tapi efeknya drastis.

---

## 3. Bikin SOP yang Bisa Dieksekusi AI

SOP biasa: step-by-step buat manusia.
SOP untuk AI agent: step-by-step yang *cukup spesifik* buat dieksekusi tanpa ambiguitas.

Ini contoh nyata SOP automasi yang kita pakai:

```
1. Scan folder raw/inbox/ — cari file baru
2. Parse setiap file: extract tanggal, divisi, author dari konten
3. Pindahkan ke raw/{divisi}/YYYY-MM/ dengan frontmatter lengkap
4. Log ke raw/_processed.log
5. Generate/update wiki articles dari data baru
6. Score kualitas wiki 0-100 pakai 10 kriteria
7. Kalau skor naik → commit. Kalau turun → revert. Stale → skip.
```

Itu bukan pseudo-code. Itu *literally* yang agent kita jalankan setiap kali `/compile`.

Kunci SOP yang bagus buat AI:
- **Spesifik** — file path, format, kriteria sukses
- **Ada decision point** — "kalau X, lakukan Y. Kalau Z, lakukan W"
- **Ada exit condition** — kapan berhenti, kapan eskalasi ke manusia

---

## 4. Belajar Ngomong ke AI (Ini 80% dari Game-nya)

Cara kamu ngomong ke AI menentukan 80% kualitas hasilnya. Serius.

Lima prinsip:

**Spesifik, bukan samar.** Jangan "fix the code." Tapi "fix TypeError di api/handlers.py line 47, fungsi process_request() menerima None dari parse_body()."

**Taruh informasi penting di awal.** Jangan cerita panjang baru kasih inti di akhir. Balik — kasih inti dulu, baru konteks.

**Pakai struktur.** Kalau instruksinya kompleks, pecah: Konteks → Task → Format Output → Batasan.

**Kasih contoh.** Satu contoh > seribu kata penjelasan. Tiga contoh = AI langsung nangkep polanya.

**Jelaskan kenapa.** Bukan cuma "lakukan X" — tapi "lakukan X **karena** Y, **supaya** Z." Agent yang paham alasan bikin keputusan yang lebih bagus di situasi yang nggak kamu prediksi.

---

## 5. Bangun Context File — Biar Nggak Ngulang

Hal paling nyebelin: harus jelasin hal yang sama berulang kali ke AI.

Solusinya? **Context file.** File yang selalu dibaca AI sebelum mulai kerja.

Di Claude Code namanya `CLAUDE.md`. Di tool lain ada `.cursorrules`, `AGENTS.md`, dll.

Isi context file:
- Siapa kita, bisnis apa
- Struktur tim dan divisi
- Aturan wajib (jangan hapus data, bahasa Indonesia, fakta bukan opini)
- Format file yang dipakai (frontmatter, tagging convention)
- Workflow yang berlaku

Ini ibarat *orientasi karyawan baru* — tapi kamu cuma nulis sekali, dan setiap "karyawan AI" baru langsung ngerti konteks tanpa ditanya.

Context file kita di Founderplus? 150+ baris. Mencakup struktur data, OKR convention, bidang/divisi, sampai slash commands. Setiap agent baru langsung operasional di hari pertama.

---

## 6. Jangan Micro-Manage Agent

Ini anti-pattern paling umum.

Kamu kasih prompt super detail, step-by-step, sampai ke level "klik tombol ini, ketik ini, enter." Hasilnya? AI jadi bodoh — dia cuma eksekutor mekanis, nggak bisa adaptasi kalau ada yang beda sedikit.

Dua mode yang perlu kamu tahu:

**Directive mode** — kasih instruksi detail langkah per langkah. Cocok untuk task yang repeatable dan critical (data migration, format conversion).

**Autonomous mode** — kasih tujuan akhir dan batasan, biarkan agent cari jalannya sendiri. Cocok untuk task yang butuh judgment (analisis, troubleshooting, research).

Rule of thumb: **mulai autonomous, tambah detail kalau hasilnya meleset.**

---

## 7. Automasi Yang Repetitif, Bukan Yang Kreatif

Step selanjutnya: identifikasi apa yang bisa di-automasi.

Cari task yang:
- Kamu lakukan lebih dari 2x seminggu
- Prosesnya sudah jelas dan bisa di-SOP-kan
- Nggak butuh creative judgment tiap kali

Contoh yang kita automasi di Founderplus:
- **Knowledge base maintenance** — agent scan raw input, compile wiki, cross-link articles. Otomatis.
- **OKR tracking** — agent update progress dari CSV, flag yang at-risk, generate summary. Otomatis.
- **Deadline monitoring** — agent scan semua milestone, categorize URGENT/PERHATIAN/MONITOR/OK. Otomatis.
- **Report generation** — agent compile data dari wiki + metrics, generate quarterly review. Semi-otomatis (perlu approval).

Yang **nggak** kita automasi:
- Keputusan strategis
- Komunikasi ke stakeholder
- Creative direction
- Hiring decisions

AI bukan pengganti judgment — dia pengganti *pekerjaan berulang yang menghabiskan waktu judgment kamu.*

---

## 8. Feedback Loop: Cara AI Makin Pintar Tiap Hari

AI agent bukan fire-and-forget. Dia *belajar* dari feedback — tapi cuma kalau kamu kasih.

Tiga jenis feedback:

**Corrective** — "Bukan begitu, yang bener begini." Paling basic. Agent langsung adjust di percakapan yang sama.

**Structural** — kamu update context file, skill, atau workflow berdasarkan pola error yang berulang. Efeknya permanen lintas sesi.

**Evaluative** — kamu bikin scoring system. Agent jalankan task, kamu (atau sistem) nilai hasilnya. Skor naik = keep. Skor turun = revert.

Di Founderplus, kita pakai evaluative feedback di ratchet loop. Agent compile wiki, sistem score kualitasnya 0-100. Skor naik → commit. Skor turun → revert. Jadi kualitas wiki *hanya bisa naik, nggak bisa turun*. Itu ratchet mechanism — dari Karpathy.

---

## 9. Token dan Biaya — Biar Nggak Boncos

Ini yang nggak banyak orang bahas: AI agent bisa *mahal* kalau kamu nggak ngerti cara kerjanya.

Setiap kata yang kamu kirim dan terima = token. Token = biaya.

Tips hemat:
- **Pakai prompt cache** — context file yang sama nggak perlu dibaca ulang tiap kali
- **Front-load context** — taruh info penting di awal, bukan di akhir
- **Jangan kirim screenshot kalau bisa kirim text** — gambar = ribuan token
- **Potong yang nggak perlu** — AI nggak perlu baca seluruh codebase buat fix satu bug

Di tim kita, pakai RTK (Rust Token Killer) yang otomatis filter output command supaya AI cuma terima info yang relevan. Hasilnya? 48,7% token savings. Itu bukan angka kecil kalau kamu jalankan agent setiap hari.

---

## 10. Roadmap 30 Hari

### Minggu 1: Setup + Fondasi (Hari 1-7)
- Update OS, install package manager (Brew/Winget/Choco) + Git + SSH key (hari 1)
- Install Node.js, Bun, Python via UV — runtime dasar (hari 1)
- Install Obsidian + Claude Code + Claude Desktop + RTK (hari 2)
- Install agent-browser + tvly (hari 2)
- Pahami Skill, Workflow, Agent (hari 3-4)
- Explore plan mode, coba prompt pertama (hari 5)
- Reverse-engineer 2-3 AI wrapper, extract skills (hari 6-7)

### Minggu 2: Komunikasi (Hari 8-14)
- Praktek 5 prinsip prompting di kerjaan harian (hari 8-10)
- Bikin context file pertama — mulai dari yang basic (hari 11-12)
- Bikin 3 slash command/skill untuk task yang paling sering (hari 13-14)

### Minggu 3: Automasi (Hari 15-21)
- Identifikasi 5 task repetitif yang bisa di-automasi (hari 15-16)
- Bikin SOP untuk masing-masing (hari 17-18)
- Deploy agent pertama — mulai dari yang paling simpel (hari 19-21)

### Minggu 4: Optimasi (Hari 22-30)
- Setup feedback loop — minimal corrective + structural (hari 22-24)
- Optimasi token usage (hari 25-26)
- Review, adjust, dan perfect sistem (hari 27-30)

---

## Cheatsheet

| Istilah | Artinya |
|---------|---------|
| **Brew / Winget / Choco** | Package manager — cara install software dari terminal (macOS / Windows) |
| **SSH Key** | Identitas digital buat otentikasi ke GitHub, server, dll — setup sekali, pakai selamanya |
| **Node.js** | Runtime JavaScript — dibutuhkan banyak CLI tools |
| **Bun** | Runtime JavaScript yang lebih cepat dari Node |
| **UV** | Package manager Python super cepat — cara bersih install Python tanpa konflik versi |
| **RTK** | Rust Token Killer — proxy yang hemat 50%+ token dengan filter output otomatis |
| **Skill** | Instruksi yang bikin AI jadi "ahli" di bidang tertentu |
| **Workflow** | SOP yang bisa dieksekusi AI tanpa ambiguitas |
| **Agent** | AI yang punya skill + workflow + bisa ambil keputusan |
| **Context file** | File orientasi yang selalu dibaca agent sebelum kerja |
| **Prompt cache** | Sistem yang bikin AI nggak perlu baca ulang context yang sama |
| **Ratchet** | Mekanisme di mana kualitas cuma bisa naik, nggak bisa turun |
| **MCP** | Konektor yang bikin AI bisa akses tool eksternal (Notion, Slack, dll) |
| **Token** | Satuan biaya AI — setiap kata yang dikirim dan diterima |

---

## Penutup

Kamu nggak perlu jadi programmer buat pakai AI agent secara serius.

Yang kamu perlu:
1. Pahami tiga building block
2. Belajar ngomong yang jelas ke AI
3. Bikin sistem yang bikin AI makin pintar tiap hari
4. Automasi yang repetitif, pertahankan yang kreatif

Sisanya? Latihan dan iterasi. Setiap hari sedikit lebih baik.

30 hari bukan target sempurna — tapi cukup buat kamu bergerak dari "nggak tahu mulai dari mana" ke "tim gue udah jalan sama AI."

---

*Artikel ini berdasarkan pengalaman nyata mengimplementasikan AI agent di Founderplus — tim 20 orang, 5 divisi, dari nol sampai operasional penuh dalam 3 bulan. Seluruh materi yang dibahas bisa dipelajari lebih dalam di course [Pengenalan Agentic AI](/sesi).*