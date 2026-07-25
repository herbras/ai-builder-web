import { motion } from 'framer-motion'
import { SpotlightCard, Arrow } from './SpotlightCard'

export type Artikel = {
  slug: string
  title: string
  description: string
  week: string
  category: 'framing' | 'tools' | 'mindset' | 'creativity'
  readingTime: string
  image: string
}

const categoryLabels: Record<Artikel['category'], string> = {
  framing: 'Framing',
  tools: 'Tools',
  mindset: 'Mindset',
  creativity: 'Kreativitas',
}

export default function ArtikelGrid({ articles }: { articles: Artikel[] }) {
  const sorted = [...articles].sort((a, b) => {
    const wa = parseInt(a.week, 10)
    const wb = parseInt(b.week, 10)
    const order = (Number.isNaN(wa) ? 0 : wa) - (Number.isNaN(wb) ? 0 : wb)
    return order
  })

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {sorted.map((a, i) => (
        <motion.div
          key={a.slug}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ delay: i * 0.04, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <SpotlightCard href={`/artikel/${a.slug}`} className="h-full">
            <div className="aspect-video overflow-hidden border-b border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900">
              <img src={a.image} alt={`Ilustrasi artikel: ${a.title}`} width={1344} height={768} loading="lazy" className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover/card:scale-[1.025] motion-reduce:transition-none" />
            </div>
            <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
                  {categoryLabels[a.category]}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500">
                  {a.readingTime}
                </span>
              </div>
              <h2 className="text-base font-semibold leading-snug tracking-tight text-neutral-900 transition-colors group-hover/card:text-neutral-600 dark:text-neutral-50 dark:group-hover/card:text-neutral-300">
                {a.title}
              </h2>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                {a.description}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-end">
              <span className="inline-flex items-center gap-1 text-xs font-medium text-neutral-500 transition-colors group-hover/card:text-neutral-900 dark:text-neutral-400 dark:group-hover/card:text-neutral-100">
                Baca <Arrow className="h-3.5 w-3.5 transition-transform group-hover/card:translate-x-0.5" />
              </span>
            </div>
            </div>
          </SpotlightCard>
        </motion.div>
      ))}
    </div>
  )
}
