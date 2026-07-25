import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { cn } from '../../lib/utils'

/**
 * CurriculumRoadmap — an interactive, auto-advancing curriculum explorer for
 * the course (`/sesi`). Adapted from the Aceternity "how it works" pattern
 * (auto-cycling tab rail + progress loader + blur-in content panel), rebuilt
 * self-contained on our own framer-motion + neutral monochrome palette so it
 * reads as a premium LXP, not a marketing landing.
 */

export type RoadmapSesi = {
  sesi: number
  title: string
  bagian: string
  summary: string
  hasSlides: boolean
  isNew?: boolean
  required?: boolean
  slug: string
  image: string
}

export type RoadmapBagian = {
  key: string
  label: string
  range: string
  image?: string
}

const CYCLE_MS = 9000

export default function CurriculumRoadmap({
  sesiList,
  bagian,
}: {
  sesiList: RoadmapSesi[]
  bagian: RoadmapBagian[]
}) {
  const sections = bagian
    .map((b) => ({
      ...b,
      items: sesiList.filter((s) => s.bagian === b.key).sort((a, b) => a.sesi - b.sesi),
    }))
    .filter((b) => b.items.length > 0)

  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  // auto-cycling stops for good once the user picks a bagian themselves —
  // it shouldn't yank the panel away while they're reading.
  const [autoplay, setAutoplay] = useState(true)
  // bump on every change so the loader bar restarts its keyframe
  const [cycle, setCycle] = useState(0)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!autoplay || paused || sections.length <= 1) return
    timer.current = setTimeout(() => {
      setActive((i) => (i + 1) % sections.length)
      setCycle((c) => c + 1)
    }, CYCLE_MS)
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [active, autoplay, paused, cycle, sections.length])

  const select = (i: number) => {
    setActive(i)
    setAutoplay(false)
  }

  if (sections.length === 0) return null
  const current = sections[active]

  return (
    <div
      className="grid gap-4 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* ── Left rail: the 4 bagian ────────────────────────────────────── */}
      <div>
        <ul className="flex flex-col gap-1.5">
          {sections.map((s, i) => {
            const isActive = i === active
            return (
              <li key={s.key} className="relative">
                <button
                  onClick={() => select(i)}
                  aria-current={isActive}
                  className={cn(
                    'group relative w-full overflow-hidden rounded-xl border px-4 py-3.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400/50 dark:focus-visible:ring-neutral-600/60',
                    isActive
                      ? 'border-brand-200 bg-brand-50/70 dark:border-brand-500/30 dark:bg-brand-500/10'
                      : 'border-transparent hover:bg-neutral-100/60 dark:hover:bg-neutral-900/50',
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        'relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono text-[11px] transition-colors',
                        isActive
                          ? 'border-brand-500 bg-brand-500 text-white dark:border-brand-400 dark:bg-brand-400 dark:text-neutral-950'
                          : 'border-neutral-300 text-neutral-500 dark:border-neutral-700 dark:text-neutral-400',
                      )}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <h3
                        className={cn(
                          'truncate text-sm font-semibold transition-colors',
                          isActive
                            ? 'text-neutral-900 dark:text-neutral-50'
                            : 'text-neutral-600 dark:text-neutral-300',
                        )}
                      >
                        {s.label}
                      </h3>
                      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
                        {s.range} · {s.items.length} sesi
                      </p>
                    </div>
                  </div>

                  {/* auto-advance loader bar */}
                  {isActive && autoplay && !paused && sections.length > 1 && (
                    <motion.span
                      key={`loader-${active}-${cycle}`}
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-brand-500 dark:bg-brand-400"
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: CYCLE_MS / 1000, ease: 'linear' }}
                    />
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      {/* ── Right panel: sesi of the active bagian ─────────────────────── */}
      <div className="relative min-h-[24rem]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.key}
            initial={{ opacity: 0, filter: 'blur(8px)', y: 8 }}
            animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            exit={{ opacity: 0, filter: 'blur(8px)', y: -8 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {current.image && (
              <img
                src={current.image}
                alt=""
                className="mb-5 h-40 w-full rounded-2xl border border-neutral-200 bg-[#faf7f2] object-contain p-2 dark:border-neutral-800 sm:h-48"
              />
            )}
            <div className="mb-5 flex items-baseline justify-between border-b border-neutral-200 pb-3 dark:border-neutral-800">
              <h2 className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">
                {current.label}
              </h2>
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-400">
                {current.range}
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {current.items.map((s, idx) => {
                const num = String(s.sesi).padStart(2, '0')
                return (
                  <motion.a
                    key={s.slug}
                    href={`/sesi/${s.slug}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className={cn(
                      'group/card block h-full overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-neutral-400 hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)] focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-50 dark:border-neutral-800 dark:bg-neutral-900/60 dark:hover:border-neutral-600 dark:focus-visible:ring-brand-400 dark:focus-visible:ring-offset-neutral-950 motion-reduce:transform-none motion-reduce:transition-none',
                      s.isNew && 'sm:col-span-2',
                    )}
                  >
                    <div
                      className={cn(
                        'relative aspect-video overflow-hidden border-b border-neutral-200/70 bg-neutral-100 dark:border-neutral-800/80 dark:bg-neutral-900',
                        s.isNew && 'sm:aspect-[2/1]',
                      )}
                    >
                      <img
                        src={s.image}
                        alt={`Ilustrasi Sesi ${num}: ${s.title}`}
                        loading="lazy"
                        decoding="async"
                        width={1344}
                        height={768}
                        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover/card:scale-[1.025] motion-reduce:transition-none"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-950/35 via-transparent to-transparent" aria-hidden="true" />
                      <span className="absolute left-3 top-3 rounded-full border border-white/50 bg-neutral-950/70 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                        Sesi {num}
                      </span>
                      <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-white/90 text-lg text-neutral-950 transition-transform duration-200 ease-out group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 motion-reduce:transition-none" aria-hidden="true">
                        ↗
                      </span>
                    </div>
                    <div className="p-5">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-600 dark:text-neutral-300">
                          {current.label}
                        </span>
                        <span className="flex items-center gap-1.5">
                          {s.isNew && <span className="rounded-full bg-brand-500/15 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-brand-700 dark:text-brand-300">Baru</span>}
                          {s.required && <span className="rounded-full bg-neutral-900 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-white dark:bg-neutral-100 dark:text-neutral-900">Wajib</span>}
                          {s.hasSlides && (
                            <span className="text-[10px] text-neutral-500 dark:text-neutral-400" title="Slide tersedia">
                              ◧
                            </span>
                          )}
                        </span>
                      </div>
                      <h3 className="text-sm font-semibold leading-snug text-neutral-900 transition-colors group-hover/card:text-neutral-600 dark:text-neutral-50 dark:group-hover/card:text-neutral-300">
                        {s.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                        {s.summary}
                      </p>
                    </div>
                  </motion.a>
                )
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
