import { motion } from 'framer-motion'

/**
 * Playful hero (adapted from playful-marketing-aceternity): a big rounded
 * bordered panel with a dotted-grid backdrop, decorative rotated cards floating
 * behind, a word-by-word headline reveal, and an emerald gradient CTA.
 * Rebuilt on our palette + content (no Next deps).
 */

const HEADLINE = ['AI', 'bekerja', 'untuk', 'kamu.']

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.06 * i, duration: 0.5, ease: [0.22, 1, 0.36, 1] } }),
}

// Decorative floating cards (desktop only) — on-brand, light, rotated.
const FLOATERS = [
  { pos: 'left-4 top-10 md:left-16 md:top-20 -rotate-[10deg]', node: 'chat' },
  { pos: 'right-4 top-12 md:right-20 md:top-24 rotate-[9deg]', node: 'check' },
  { pos: 'left-6 bottom-12 md:left-24 md:bottom-24 rotate-[7deg]', node: 'prompt' },
  { pos: 'right-5 bottom-10 md:right-28 md:bottom-24 -rotate-[8deg]', node: 'stat' },
]

function Floater({ node }: { node: string }) {
  const base = 'rounded-2xl border border-neutral-200 bg-white/90 shadow-beautiful-sm backdrop-blur dark:border-neutral-800 dark:bg-neutral-900/80'
  if (node === 'chat')
    return (
      <div className={`${base} w-52 p-3.5`}>
        <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.2em] text-neutral-400">WhatsApp · Komunitas</p>
        <p className="rounded-lg rounded-tl-sm bg-neutral-100 px-2.5 py-1.5 text-xs text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200">Mentok bikin caption nih…</p>
        <p className="mt-1.5 ml-auto w-fit rounded-lg rounded-tr-sm bg-brand-500/15 px-2.5 py-1.5 text-xs text-brand-700 dark:text-brand-200">Gas, aku bantuin!</p>
      </div>
    )
  if (node === 'check')
    return (
      <div className={`${base} flex w-44 items-center gap-2.5 p-3.5`}>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} className="h-3.5 w-3.5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
        </span>
        <span className="text-xs font-medium text-neutral-700 dark:text-neutral-200">Tugas kelar 3× lebih cepat</span>
      </div>
    )
  if (node === 'prompt')
    return (
      <div className={`${base} w-56 p-3.5`}>
        <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-neutral-400">Prompt</p>
        <p className="mt-1.5 font-mono text-xs text-neutral-600 dark:text-neutral-300">"buatkan 5 ide konten buat jualan kopi…"</p>
      </div>
    )
  return (
    <div className={`${base} px-4 py-3 text-center`}>
      <p className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">20+ sesi</p>
      <p className="text-[10px] text-neutral-500 dark:text-neutral-400">materi praktis</p>
    </div>
  )
}

export default function PlayfulHero({ waUrl }: { waUrl: string }) {
  return (
    <div className="relative mx-auto mt-4 max-w-6xl overflow-hidden rounded-[32px] border border-neutral-200 px-4 py-16 dark:border-neutral-800 sm:py-24 lg:py-28">
      {/* dotted grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgb(120 120 120 / 0.25) 1px, transparent 1px)',
          backgroundSize: '11px 11px',
        }}
      />
      {/* emerald glow */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 -z-20 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-500/10 blur-3xl" />

      {/* floating cards (desktop) */}
      <div aria-hidden className="absolute inset-0 -z-10 hidden md:block">
        {FLOATERS.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute ${f.pos}`}
          >
            <Floater node={f.node} />
          </motion.div>
        ))}
      </div>

      {/* content */}
      <div className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-sm font-medium text-brand-600 dark:text-brand-400"
        >
          #AIforEveryone
        </motion.span>

        <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-6xl lg:text-7xl">
          <motion.span
            initial="hidden"
            animate="show"
            custom={0}
            variants={fadeUp}
            className="block text-neutral-400 dark:text-neutral-500"
          >
            Satu tujuan:
          </motion.span>
          <span className="mt-1 block">
            {HEADLINE.map((w, i) => (
              <motion.span key={i} className="mr-[0.25em] inline-block" initial="hidden" animate="show" custom={i + 1} variants={fadeUp}>
                {w}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="mt-6 max-w-xl text-lg leading-snug text-neutral-600 dark:text-neutral-300 sm:text-xl"
        >
          Kelas AI praktis untuk non-teknis — spesifik per bidang. Pilih yang relevan, atau ambil semua. Belajar bareng komunitas yang gerak.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.5 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-brand-500 to-brand-600 px-7 py-4 text-base font-semibold text-white shadow-lg shadow-brand-500/25 transition-opacity hover:opacity-90"
          >
            Gabung komunitas — gratis
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4"><path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
          </a>
          <a
            href="#kelas"
            className="inline-flex items-center justify-center rounded-xl border border-neutral-300 px-6 py-4 text-base font-medium text-neutral-900 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-100 dark:hover:bg-neutral-900"
          >
            Lihat semua kelas
          </a>
        </motion.div>
        <p className="mt-5 text-xs text-neutral-500 dark:text-neutral-400">
          Sudah punya akun?{' '}
          <a href="/login" className="underline hover:text-neutral-900 dark:hover:text-neutral-50">Masuk</a>
        </p>
      </div>
    </div>
  )
}
