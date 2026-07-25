import { motion } from 'framer-motion'
import { SpotlightCard, Arrow } from './SpotlightCard'

export type SkillItem = {
  slug: string
  title: string
  summary: string
  category: string
  level: string
  status: string
}

const categoryLabel: Record<string, string> = {
  cinematic: 'Cinematic',
  fashion: 'Fashion',
  taste: 'Taste',
  prompting: 'Prompting',
  workflow: 'Workflow',
}

const levelLabel: Record<string, string> = {
  intermediate: 'Intermediate',
  advanced: 'Advanced',
}

function CardInner({ s }: { s: SkillItem }) {
  return (
    <>
      <div>
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
            {categoryLabel[s.category] ?? s.category}
          </span>
          {s.status === 'coming-soon' ? (
            <span className="font-mono text-[9px] uppercase tracking-[0.25em] px-1.5 py-0.5 rounded border border-neutral-300 text-neutral-500 dark:border-neutral-700 dark:text-neutral-400">
              Segera
            </span>
          ) : (
            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-neutral-400 dark:text-neutral-500">
              {levelLabel[s.level] ?? s.level}
            </span>
          )}
        </div>
        <h3 className="text-sm font-semibold leading-snug tracking-tight text-neutral-900 transition-colors group-hover/card:text-neutral-600 dark:text-neutral-50 dark:group-hover/card:text-neutral-300">
          {s.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600 line-clamp-2 dark:text-neutral-400">
          {s.summary}
        </p>
      </div>
      {s.status === 'ready' ? (
        <div className="mt-4 flex items-center justify-end">
          <span className="inline-flex items-center gap-1 text-xs font-medium text-neutral-500 transition-colors group-hover/card:text-neutral-900 dark:text-neutral-400 dark:group-hover/card:text-neutral-100">
            Buka <Arrow className="h-3.5 w-3.5 transition-transform group-hover/card:translate-x-0.5" />
          </span>
        </div>
      ) : (
        <div className="mt-4">
          <span className="text-xs text-neutral-400 dark:text-neutral-500">Lagi disiapin — nantikan ya.</span>
        </div>
      )}
    </>
  )
}

export default function KenalanSkillsGrid({ items }: { items: SkillItem[] }) {
  const sorted = [...items]

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {sorted.map((s, i) => (
        <motion.div
          key={s.slug}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ delay: i * 0.04, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {s.status === 'ready' ? (
            <SpotlightCard href={`/kenalan/skills/${s.slug}`} className="h-full p-5">
              <CardInner s={s} />
            </SpotlightCard>
          ) : (
            <div className="group/card relative flex h-full cursor-default flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-white p-5 opacity-60 dark:border-neutral-800 dark:bg-neutral-900/60">
              <div className="relative flex h-full flex-col justify-between">
                <CardInner s={s} />
              </div>
            </div>
          )}
        </motion.div>
      ))}
    </div>
  )
}
