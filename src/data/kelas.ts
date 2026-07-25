/**
 * Class catalog + membership config for the growwithai-style model.
 * EDIT THIS FILE to add classes, flip availability, or set real prices/links.
 */

export type KelasStatus = 'available' | 'coming-soon'

export type Kelas = {
  slug: string
  name: string
  blurb: string
  tags: string[]
  status: KelasStatus
  image?: string
  imageAlt?: string
  /** Where the CTA goes when available (checkout / class page). */
  href?: string
}

export const CLASSES: Kelas[] = [
  {
    slug: 'pengenalan-agentic-ai',
    name: 'Pengenalan Agentic AI',
    blurb: 'Fondasi buat semua kelas lain. Dari paham dasar sampai bisa praktek bareng AI agent — building block, cara kerja, tools, arsitektur.',
    tags: ['Fondasi', 'Building Block', 'Studi Kasus'],
    status: 'available',
    href: '/buy',
    image: '/classes/faceless-agentic-ai.webp',
    imageAlt: 'Tangan menyusun alur AI agent di layar komputer',
  },
  {
    slug: 'ai-for-solopreneur',
    name: 'AI for Solopreneur',
    blurb: 'Jalankan bisnis seolah punya tim lengkap, tanpa perlu merekrut siapapun. Strategi, konten, customer service, dan operasional — semua dibantu AI.',
    tags: ['Strategi Bisnis', 'Konten & Pemasaran', 'Operasional'],
    status: 'coming-soon',
    image: '/classes/faceless-solopreneur.webp',
    imageAlt: 'Tangan mengelola pesanan dan laptop di studio bisnis kecil',
  },
  {
    slug: 'ai-for-student',
    name: 'AI for Student',
    blurb: 'Riset, nulis, dan belajar lebih cepat dari teman sekelas. Tugas, skripsi, dan materi baru jadi jauh lebih mudah.',
    tags: ['Riset & Skripsi', 'Belajar Materi', 'Nulis Akademik'],
    status: 'coming-soon',
    image: '/classes/faceless-student.webp',
    imageAlt: 'Tangan belajar dan melakukan riset di meja perpustakaan',
  },
  {
    slug: 'ai-for-business',
    name: 'AI for Business',
    blurb: 'Optimalkan bisnis kamu dengan AI: dari copywriting produk, strategi penjualan, riset pasar, sampai customer service yang responsif.',
    tags: ['Strategi Bisnis', 'Copywriting', 'Riset Pasar'],
    status: 'coming-soon',
    image: '/classes/faceless-business.webp',
    imageAlt: 'Seseorang dari belakang menyusun strategi bisnis di papan',
  },
  {
    slug: 'ai-for-content-creator',
    name: 'AI for Content Creator',
    blurb: 'Produksi konten lebih cepat dan konsisten. Ide, skrip, caption, sampai strategi posting — semua bisa dibantu AI.',
    tags: ['Ide & Skrip', 'Caption & Copy', 'Strategi Konten'],
    status: 'coming-soon',
    image: '/classes/faceless-content-creator.webp',
    imageAlt: 'Tangan menyiapkan kamera dan storyboard di studio content creator',
  },
  { slug: 'ai-for-productivity', name: 'AI for Productivity', blurb: '', tags: [], status: 'coming-soon' },
  { slug: 'ai-for-employed', name: 'AI for Employed', blurb: '', tags: [], status: 'coming-soon' },
  { slug: 'ai-for-freelancer', name: 'AI for Freelancer', blurb: '', tags: [], status: 'coming-soon' },
  { slug: 'ai-for-marketer', name: 'AI for Marketer', blurb: '', tags: [], status: 'coming-soon' },
]

/**
 * Pricing — owner-confirmed (NOT guessed), 19 July 2026.
 * - Member is a one-time community entry product.
 * - All Resource is a yearly subscription.
 * - All Time is a one-time purchase with lifetime access.
 * - perClass = real flagship price (Pengenalan Agentic AI) from Founderplus (fp cli).
 * All three checkout products are published in Founderplus and verified via fp cli.
 */
export const PRICING = {
  member: 29000,
  yearly: 499000,
  allTime: 1000000,
  perClass: 350000, // Pengenalan Agentic AI — real, from fp cli
}

export const priceLabel = (n: number | null | undefined) => (n == null ? 'Segera' : rupiah(n))

export const PLANS = [
  {
    key: 'member',
    name: 'Member',
    price: PRICING.member,
    period: 'sekali',
    note: 'Pintu masuk buat belajar dan tumbuh bareng komunitas.',
    badge: '',
    slug: 'member-ai-builder-e3781e52',
    type: 'customProduct',
    features: ['Gabung komunitas member', 'Ikut ruang belajar bareng', 'Akses materi gratis', 'Dapat update resource baru'],
  },
  {
    key: 'yearly',
    name: 'All Resource',
    price: PRICING.yearly,
    period: '/tahun',
    note: 'Semua kelas dan resource, aktif selama satu tahun.',
    badge: 'Paling populer',
    slug: 'all-resource-1-tahun-ai-builder-f2c5dfde',
    type: 'customProduct',
    features: ['Akses semua kelas & resource', 'Resource baru otomatis kebagian', 'Materi + slide bisa diulang', 'Komunitas member termasuk'],
  },
  {
    key: 'all-time',
    name: 'All Time',
    price: PRICING.allTime,
    period: 'sekali',
    note: 'Bayar sekali. Semua kelas dan resource jadi milikmu selamanya.',
    badge: 'Akses selamanya',
    slug: 'all-time-ai-builder-dd955e4e',
    type: 'customProduct',
    features: ['Akses semua kelas & resource selamanya', 'Semua resource baru ikut terbuka', 'Materi + slide bisa diulang', 'Komunitas member termasuk'],
  },
]

/**
 * On-site WhatsApp CTAs point to our trackable /join redirect (NOT the raw
 * invite) so every entry is logged before redirecting to the clean WhatsApp
 * group. For per-channel attribution, share /join?utm_source=instagram etc.
 * The real invite lives in src/pages/join.ts.
 */
export const WHATSAPP_COMMUNITY_URL = '/join'

export const OUTCOMES = [
  'Kerja lebih cepat dan hasilkan lebih banyak di waktu yang sama',
  'Otomasi pekerjaan repetitif yang buang-buang waktu kamu',
  'Kembangkan bisnis atau karir seolah punya tim sendiri',
  'Bangun income tambahan dengan skill AI yang bisa dimonetisasi',
  'Tidak perlu coding — cukup tahu cara pakai AI dengan benar',
]

export const AUDIENCE = [
  {
    icon: 'briefcase',
    title: 'Karyawan & profesional',
    desc: 'Sudah kerja dan ingin hasil lebih banyak di waktu yang sama.',
  },
  {
    icon: 'store',
    title: 'Pebisnis & owner',
    desc: 'Punya bisnis dan mau berkembang tanpa banyak merekrut orang.',
  },
  {
    icon: 'cap',
    title: 'Mahasiswa',
    desc: 'Mau selangkah lebih maju dari teman sekelas, mulai dari sekarang.',
  },
  {
    icon: 'spark',
    title: 'Freelancer & side-hustler',
    desc: 'Mau cuan tambahan dan bangun income stream baru dengan skill AI.',
  },
] as const

// Pengajar — Ibrahim. Bio grounded di konten sesi yang ada (first-person voice).
// `photo`: memakai aset foto personal-brand Ibrahim.
// Kalau null, kartu pakai monogram signature (bukan stock photo).
export const INSTRUCTOR = {
  name: 'Ibrahim',
  role: 'Head of Product and Tech · Founderplus',
  photo: '/images/ibrahim/welcome.webp' as string | null,
  initial: 'I',
  bio: 'Aku trial-error sama AI 6 bulan sebelum nemu caranya — bukan nambah prompt, tapi nulis cara berpikir aku jadi satu dokumen yang AI baca tiap kali. Sejak itu hasilnya beda. Semua yang aku pelajari itu aku tuangin di sini, dirancang biar bisa diikutin orang non-teknis dari nol.',
  points: [
    'Belajar dari studi kasus nyata, bukan teori',
    'Materi diupdate terus — AI gerak cepat, kelasnya nyusul',
    'Ditemenin langsung di komunitas WhatsApp',
  ],
} as const

// Testimonial member — SENGAJA kosong sampai diisi quote ASLI.
// Jangan diisi nama/quote fiktif (bikin hilang kredibilitas). Section di
// homepage cuma render kalau array ini ada isinya.
// Format: { name, role, message, avatar?: '/path.webp' }
export const TESTIMONIALS: { name: string; role: string; message: string; avatar?: string }[] = [
  // { name: 'Nama Member', role: 'Freelancer, Bandung', message: 'Kalimat asli dari mereka...', avatar: '/kenalan/member-1.webp' },
]

export const rupiah = (n: number) => 'Rp ' + n.toLocaleString('id-ID')
