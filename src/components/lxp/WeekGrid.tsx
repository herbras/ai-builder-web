import { motion } from 'framer-motion'
import { SpotlightCard, Arrow } from './SpotlightCard'

export type Week = {
  week: number
  title: string
  phase: string
  estimatedTime: string
  preworkTime: string
  slug: string
  image: string
}
export type Phase = { key: string; label: string; range: string; desc: string }

export default function WeekGrid({ weeks, phases }: { weeks: Week[]; phases: Phase[] }) {
  const groups = phases
    .map((p) => ({ ...p, items: weeks.filter((w) => w.phase === p.key).sort((a, b) => a.week - b.week) }))
    .filter((g) => g.items.length > 0)

  return (
    <div className="space-y-12">
      {groups.map((g, gi) => (
        <section key={g.key}>
          {/* Phase header */}
          <div className="mb-5 flex items-center gap-3 border-b border-neutral-200 pb-3 dark:border-neutral-800">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-neutral-900 font-mono text-[11px] text-neutral-50 dark:bg-neutral-50 dark:text-neutral-900">
              {gi + 1}
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">{g.label}</h2>
              <p className="truncate text-xs text-neutral-500 dark:text-neutral-400">{g.desc}</p>
            </div>
            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-400">{g.range}</span>
          </div>

          {/* Week cards */}
          <div className="grid gap-3 sm:grid-cols-2">
            {g.items.map((w, i) => (
              <motion.div
                key={w.slug}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.04, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard href={`/week/${w.slug}`} className="h-full">
                  <div className="aspect-video overflow-hidden border-b border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900">
                    <img src={w.image} alt={`Ilustrasi Minggu ${w.week}: ${w.title}`} width={1344} height={768} loading="lazy" className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover/card:scale-[1.025] motion-reduce:transition-none" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
                        Minggu {String(w.week).padStart(2, '0')}
                      </span>
                      <span className="font-mono text-[10px] text-neutral-400 dark:text-neutral-500">{w.estimatedTime}</span>
                    </div>
                    <h3 className="text-sm font-semibold leading-snug tracking-tight text-neutral-900 transition-colors group-hover/card:text-neutral-600 dark:text-neutral-50 dark:group-hover/card:text-neutral-300">
                      {w.title}
                    </h3>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-neutral-500 dark:text-neutral-400">{w.preworkTime} pre-work</span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-neutral-500 transition-colors group-hover/card:text-neutral-900 dark:text-neutral-400 dark:group-hover/card:text-neutral-100">
                      Buka <Arrow className="h-3.5 w-3.5 transition-transform group-hover/card:translate-x-0.5" />
                    </span>
                  </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
