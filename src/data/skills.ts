export interface Skill {
  title: string;
  description: string;
  prompt: string;
  tags: string[];
}

export interface SkillCategory {
  id: string;
  label: string;
  description: string;
  skills: Skill[];
}

export const categories: SkillCategory[] = [
  {
    id: 'prompting-101',
    label: 'Prompting 101',
    description: 'Dasar-dasar prompting yang wajib dikuasai sebelum pakai AI agent manapun.',
    skills: [
      {
        title: 'Pola: Role + Context + Task',
        description: 'Template dasar yang paling sering dipakai. Kasih AI peran, konteks masalah, lalu task spesifik.',
        prompt: `Kamu adalah [ROLE] yang berpengalaman di [DOMAIN].

Konteks: [jelaskan situasi/masalah kamu]

Tugas: [apa yang kamu mau AI lakukan]

Output yang diharapkan: [format, panjang, gaya bahasa]`,
        tags: ['dasar', 'template'],
      },
      {
        title: 'Pola: Step-by-Step Reasoning',
        description: 'Minta AI berpikir tahap demi tahap. Hasilnya lebih akurat untuk masalah kompleks.',
        prompt: `Saya ingin [GOAL].

Tolong pikirkan ini step-by-step:
1. Analisis dulu apa yang perlu dilakukan
2. Identifikasi potensi masalah atau edge case
3. Buat rencana implementasi
4. Eksekusi dan jelaskan setiap langkah

Jangan langsung kasih jawaban final — tunjukkan proses berpikir kamu.`,
        tags: ['dasar', 'reasoning'],
      },
      {
        title: 'Pola: Few-Shot Examples',
        description: 'Kasih 2-3 contoh output yang kamu mau. AI akan ikuti pattern-nya.',
        prompt: `Saya butuh [JENIS KONTEN] dengan gaya berikut.

Contoh 1:
Input: [contoh input]
Output: [contoh output yang kamu mau]

Contoh 2:
Input: [contoh input]
Output: [contoh output yang kamu mau]

Sekarang buatkan untuk:
Input: [input kamu yang sebenarnya]`,
        tags: ['dasar', 'template'],
      },
      {
        title: 'Pola: Constraint-Based Prompting',
        description: 'Kasih batasan yang jelas supaya output tidak melebar kemana-mana.',
        prompt: `Buatkan [APA YANG DIMAU].

Batasan:
- Maksimal [X] kata/paragraf/item
- Bahasa: [Indonesia/English/campuran]
- Tone: [formal/casual/teknikal]
- Jangan include: [hal yang tidak diinginkan]
- Harus include: [hal yang wajib ada]
- Format: [bullet points/paragraf/tabel/JSON]`,
        tags: ['dasar', 'template'],
      },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend Developer',
    description: 'Skills untuk build UI, landing page, dan web app. Cocok dipakai di Claude Code atau Kimi CLI.',
    skills: [
      {
        title: 'Buat Landing Page dari Deskripsi',
        description: 'Deskripsikan produk kamu, AI buatkan landing page lengkap dengan responsive design.',
        prompt: `Buatkan landing page untuk produk saya:

Nama produk: [NAMA]
Deskripsi singkat: [1-2 kalimat tentang produk]
Target user: [siapa yang pakai]
Fitur utama: [3-5 fitur]
CTA: [apa yang kamu mau visitor lakukan]

Tech stack: Astro + Tailwind CSS
Style: modern, clean, glassmorphic cards, neutral color palette
Sections yang dibutuhkan: hero, features, pricing, CTA
Harus mobile-responsive.`,
        tags: ['landing page', 'astro', 'tailwind'],
      },
      {
        title: 'Debug Layout / CSS Issue',
        description: 'Kasih screenshot atau deskripsikan masalah layout, AI bantu debug.',
        prompt: `Saya punya masalah layout di halaman web saya.

Yang terjadi: [deskripsikan bug visual]
Yang diharapkan: [deskripsikan tampilan yang benar]

File yang relevan: [path ke file]

Tolong:
1. Identifikasi penyebab masalah
2. Jelaskan kenapa bisa terjadi
3. Kasih fix yang minimal (jangan refactor semua)`,
        tags: ['debug', 'css', 'layout'],
      },
      {
        title: 'Convert Design ke Code',
        description: 'Deskripsikan design dari Figma/screenshot, AI generate code-nya.',
        prompt: `Tolong convert design ini ke code.

Deskripsi visual:
- Layout: [grid/flex/stack, berapa kolom]
- Warna: [palette yang dipakai]
- Typography: [font, ukuran heading/body]
- Komponen: [card, button, form, dll]
- Spacing: [rapat/longgar]

Tech: React/Astro component + Tailwind CSS
Harus responsive (mobile-first).
Jangan pakai library UI external kecuali diminta.`,
        tags: ['design', 'component', 'tailwind'],
      },
      {
        title: 'Tambah Animasi & Micro-interaction',
        description: 'Buat UI lebih hidup dengan animasi yang tasteful.',
        prompt: `Tambahkan animasi ke komponen ini: [NAMA/PATH KOMPONEN]

Yang saya mau:
- [scroll reveal / hover effect / loading state / page transition]
- Subtle, tidak berlebihan
- Performance-friendly (prefer CSS transitions, pakai Framer Motion kalau perlu)

Jangan ubah functionality yang sudah ada, hanya tambahkan animasi.`,
        tags: ['animasi', 'framer motion', 'ux'],
      },
      {
        title: 'Optimize Web Performance',
        description: 'Audit dan improve Core Web Vitals.',
        prompt: `Audit performa halaman web saya dan berikan improvement.

URL/File: [path atau URL]

Fokus pada:
1. Largest Contentful Paint (LCP) — image optimization, font loading
2. Cumulative Layout Shift (CLS) — explicit dimensions, font swap
3. Interaction to Next Paint (INP) — minimize JS blocking

Untuk setiap issue, kasih:
- Masalah spesifik
- Impact (high/medium/low)
- Fix yang bisa langsung diimplementasi`,
        tags: ['performance', 'core web vitals'],
      },
    ],
  },
  {
    id: 'belajar',
    label: 'Teman Belajar',
    description: 'AI jadi tutor personal. Cocok untuk memahami konsep baru, review code, dan belajar dari error.',
    skills: [
      {
        title: 'Jelaskan Seperti Saya 5 Tahun',
        description: 'Minta AI jelaskan konsep teknis dengan bahasa super sederhana.',
        prompt: `Jelaskan [KONSEP/TEKNOLOGI] seperti saya anak 5 tahun.

Pakai analogi dari kehidupan sehari-hari.
Jangan pakai jargon teknis.
Kalau harus pakai istilah teknis, langsung kasih penjelasan di sebelahnya.

Setelah penjelasan, kasih 1 contoh nyata yang bisa saya coba sendiri.`,
        tags: ['belajar', 'pemula'],
      },
      {
        title: 'Review Code Saya',
        description: 'Minta AI review code dan kasih feedback konstruktif.',
        prompt: `Review code saya di [FILE/PATH].

Saya level: [pemula/intermediate]
Konteks: code ini untuk [apa fungsinya]

Tolong review:
1. Apakah ada bug atau error yang mungkin terjadi?
2. Apakah ada security issue?
3. Mana yang bisa disederhanakan?
4. Best practice apa yang saya lewatkan?

Kasih feedback yang konstruktif dan jelaskan KENAPA, bukan cuma APA.
Jangan refactor total — kasih saran incremental.`,
        tags: ['code review', 'belajar'],
      },
      {
        title: 'Bantu Pahami Error Message',
        description: 'Paste error message, AI jelaskan artinya dan cara fix.',
        prompt: `Saya dapat error ini:

\`\`\`
[PASTE ERROR MESSAGE]
\`\`\`

Konteks: saya sedang [apa yang lagi dilakukan]
File: [path ke file yang error]

Tolong:
1. Jelaskan error ini artinya apa (bahasa manusia)
2. Kenapa bisa terjadi
3. Cara fix-nya (step by step)
4. Gimana cara mencegah error ini di masa depan`,
        tags: ['debug', 'error', 'belajar'],
      },
      {
        title: 'Buat Flashcard dari Materi',
        description: 'Convert materi/dokumentasi jadi flashcard untuk review.',
        prompt: `Buatkan flashcard dari materi berikut:

[PASTE MATERI/DOKUMENTASI/CATATAN]

Format setiap flashcard:
Q: [pertanyaan singkat]
A: [jawaban singkat, max 2-3 kalimat]

Buat [10-20] flashcard.
Urutkan dari konsep paling basic ke advanced.
Sertakan 2-3 flashcard "gotcha" (misconception umum).`,
        tags: ['belajar', 'review'],
      },
      {
        title: 'Buat Mini Project untuk Latihan',
        description: 'AI buatkan project kecil yang sesuai level kamu untuk practice.',
        prompt: `Saya mau latihan [SKILL/TEKNOLOGI].

Level saya: [pemula/intermediate]
Waktu yang tersedia: [30 min / 1 jam / 2 jam]
Tech stack: [yang mau dipakai]

Buatkan spec mini project yang:
1. Bisa selesai dalam waktu yang tersedia
2. Melatih skill yang saya sebutkan
3. Punya output yang jelas (bisa di-demo)

Kasih:
- Deskripsi project
- Acceptance criteria (kapan dianggap selesai)
- Hint kalau stuck (tapi jangan kasih jawaban langsung)`,
        tags: ['latihan', 'project'],
      },
    ],
  },
  {
    id: 'marketing',
    label: 'Marketing & Copy',
    description: 'Skills untuk bikin copy, konten, dan strategi marketing produk.',
    skills: [
      {
        title: 'Tulis Product Copy yang Compelling',
        description: 'Dari deskripsi produk, AI buatkan copy yang menjual.',
        prompt: `Buatkan product copy untuk:

Produk: [NAMA PRODUK]
Apa yang dilakukan: [1 kalimat]
Target audience: [siapa, masalah apa yang mereka punya]
Unique value: [kenapa produk ini beda dari yang lain]
Tone: [profesional/casual/playful/urgent]

Yang dibutuhkan:
1. Headline (max 10 kata, harus hook langsung)
2. Subheadline (1-2 kalimat)
3. 3 bullet points fitur (fokus benefit, bukan feature)
4. CTA button text
5. Social proof section (template)

Jangan pakai kata-kata klise seperti "revolutionary" atau "game-changing".`,
        tags: ['copywriting', 'produk'],
      },
      {
        title: 'Buat Content Calendar 1 Minggu',
        description: 'Generate rencana konten sosial media untuk 7 hari.',
        prompt: `Buatkan content calendar 7 hari untuk brand saya.

Brand: [NAMA]
Produk/service: [apa yang dijual]
Platform: [Instagram/Twitter/LinkedIn/TikTok]
Target audience: [siapa]
Objective minggu ini: [awareness/engagement/conversion]

Untuk setiap hari, kasih:
- Tipe konten (carousel/single image/video/story/thread)
- Hook/headline
- Inti pesan (2-3 kalimat)
- CTA
- Hashtag yang relevan (max 5)

Variasi tipe konten — jangan semua sama.`,
        tags: ['social media', 'content'],
      },
      {
        title: 'Analisis Kompetitor',
        description: 'Bantu mapping kelebihan dan kekurangan kompetitor.',
        prompt: `Bantu saya analisis kompetitor.

Produk saya: [NAMA + deskripsi singkat]
Kompetitor: [LIST 2-3 nama kompetitor]

Untuk setiap kompetitor, analisis:
1. Value proposition mereka
2. Kelebihan (apa yang mereka lakukan dengan baik)
3. Kekurangan/gap (apa yang kurang)
4. Pricing model
5. Target audience mereka

Lalu kasih:
- Positioning map sederhana (2 axis)
- 3 angle/opportunity yang bisa saya ambil
- "Blue ocean" area yang belum dicover kompetitor`,
        tags: ['strategi', 'kompetitor'],
      },
      {
        title: 'Tulis Email Sequence (3 emails)',
        description: 'Buat email onboarding atau nurturing sequence.',
        prompt: `Buatkan email sequence 3 email untuk [TUJUAN: onboarding/nurturing/launch].

Produk: [NAMA]
Audience: [siapa]
Trigger: [kapan email pertama dikirim]
Interval: [berapa hari antar email]

Untuk setiap email:
- Subject line (A/B: 2 opsi)
- Preview text
- Body (max 150 kata, conversational)
- CTA button
- PS line (optional hook)

Tone: seperti ngobrol sama teman, bukan corporate.
Setiap email harus punya 1 tujuan jelas.`,
        tags: ['email', 'sequence'],
      },
      {
        title: 'Generate SEO Blog Outline',
        description: 'Dari keyword, AI buatkan outline artikel yang SEO-friendly.',
        prompt: `Buatkan blog post outline yang SEO-optimized.

Target keyword: [KEYWORD UTAMA]
Secondary keywords: [2-3 keyword pendukung]
Search intent: [informational/transactional/navigational]
Target word count: [800/1500/2500]

Outline harus include:
1. Title tag (max 60 chars) + meta description (max 155 chars)
2. H1 heading
3. H2/H3 structure (logical flow)
4. Untuk setiap section: 1-2 kalimat tentang apa yang harus dibahas
5. Internal link opportunities
6. CTA placement

Fokus pada user value, bukan keyword stuffing.`,
        tags: ['seo', 'blog', 'content'],
      },
    ],
  },
];
