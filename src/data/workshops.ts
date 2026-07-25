/**
 * Workshop showcase — live classes / tutorials you've run (with slides).
 * EDIT THIS: replace the example entries with your real workshops.
 * - status: 'past' (ada rekaman/slides) | 'upcoming' (akan datang)
 * - slidesUrl: link ke slide deck (boleh /sesi/slides/<slug>.html, Google Slides, dll)
 * - recordingUrl: link rekaman (YouTube, dll) — opsional
 * - span: lebar kartu di bento grid ('wide' = 2 kolom di lg, default 1)
 */

export type WorkshopStatus = 'past' | 'upcoming'

export type Workshop = {
  slug: string
  title: string
  date: string // bebas formatnya, mis. "Mei 2026"
  blurb: string
  tags: string[]
  audience?: string
  slidesUrl?: string
  recordingUrl?: string
  status: WorkshopStatus
  span?: 'wide' | 'normal'
  cover?: string // /workshop/<slug>.webp — Recraft cover; falls back to a gradient
}

// CONTOH — ganti dengan workshop asli kamu.
export const WORKSHOPS: Workshop[] = [
  {
    slug: 'bikin-landing-page-pakai-ai',
    cover: '/workshop/bikin-landing-page-pakai-ai.webp',
    title: 'Bikin Landing Page Cuma Modal Ngobrol sama AI',
    date: 'Mei 2026',
    blurb: 'Dari nol sampai live: bikin landing page jualan tanpa nulis kode, cukup deskripsiin ke AI. Live coding + slides.',
    tags: ['Vibe Coding', 'No-code', 'Live'],
    audience: 'Non-teknis',
    slidesUrl: '#',
    recordingUrl: '#',
    status: 'past',
    span: 'wide',
  },
  {
    slug: 'workflow-otomatis-operasional',
    cover: '/workshop/workflow-otomatis-operasional.webp',
    title: 'Workflow Otomatis buat Operasional Bisnis',
    date: 'April 2026',
    blurb: 'Otomasi tugas repetitif tim — reporting, follow-up, SOP — pakai AI agent.',
    tags: ['Workflow', 'Operasional'],
    audience: 'Founder & Ops',
    slidesUrl: '#',
    status: 'past',
  },
  {
    slug: 'riset-pasar-kilat-ai',
    cover: '/workshop/riset-pasar-kilat-ai.webp',
    title: 'Riset Pasar Kilat pakai AI',
    date: 'Maret 2026',
    blurb: 'Validasi ide & gali insight kompetitor dalam hitungan menit, bukan minggu.',
    tags: ['Riset', 'Strategi'],
    audience: 'Bisnis',
    slidesUrl: '#',
    status: 'past',
  },
  {
    slug: 'agentic-ai-buat-pemula',
    cover: '/workshop/agentic-ai-buat-pemula.webp',
    title: 'Agentic AI buat Pemula',
    date: 'Segera',
    blurb: 'Kenalan sama AI agent: apa itu, cara kerja, dan gimana mulai pakainya buat kerjaan sehari-hari.',
    tags: ['Agentic AI', 'Dasar'],
    audience: 'Semua',
    status: 'upcoming',
  },
]
