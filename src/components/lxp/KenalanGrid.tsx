import { useState } from 'react'
import { motion } from 'framer-motion'
import { SpotlightCard, Arrow } from './SpotlightCard'

export type Sesi = {
  slug: string
  sesi: number
  title: string
  summary: string
  durasi: string
  heroImage?: string
}

function Thumb({ sesiNum, title, heroImage }: { sesiNum: string; title: string; heroImage?: string }) {
  const [hidden, setHidden] = useState(false)
  const src = heroImage || `/kenalan/sesi-${sesiNum}.webp`
  return (
    <div className="aspect-[4/3] overflow-hidden border-b border-neutral-200/70 bg-neutral-100 dark:border-neutral-800/80 dark:bg-neutral-950">
      {!hidden && (
        <img
          src={src}
          alt={`Ilustrasi Sesi ${sesiNum}: ${title}`}
          loading="lazy"
          decoding="async"
          onError={() => setHidden(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-[1.03]"
        />
      )}
    </div>
  )
}

export default function KenalanGrid({ items }: { items: Sesi[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((s, i) => {
        const sesiNum = String(s.sesi).padStart(2, '0')
        return (
          <motion.div
            key={s.slug}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: i * 0.04, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <SpotlightCard href={`/kenalan/${s.slug}`} className="h-full">
              <Thumb sesiNum={sesiNum} title={s.title} heroImage={s.heroImage} />
              <div className="flex flex-1 flex-col p-5">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
                    Sesi {sesiNum} · {s.durasi}
                  </span>
                </div>
                <h3 className="mb-2 text-sm font-semibold leading-snug tracking-tight text-neutral-900 transition-colors group-hover/card:text-neutral-600 dark:text-neutral-50 dark:group-hover/card:text-neutral-300">
                  {s.title}
                </h3>
                <p className="line-clamp-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {s.summary}
                </p>
                <div className="mt-4 flex items-center justify-end">
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-neutral-500 transition-colors group-hover/card:text-neutral-900 dark:text-neutral-400 dark:group-hover/card:text-neutral-100">
                    Buka <Arrow className="h-3.5 w-3.5 transition-transform group-hover/card:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        )
      })}
    </div>
  )
}
