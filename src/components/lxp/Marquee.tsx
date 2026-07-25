import { motion } from 'framer-motion'

/**
 * Infinite marquee (dependency-free, framer-motion). Used for a moving strip of
 * class topics under the hero — creative motion, honest data. Pauses on hover.
 */
export default function Marquee({
  items,
  duration = 32,
  reverse = false,
}: {
  items: string[]
  duration?: number
  reverse?: boolean
}) {
  const row = [...items, ...items]
  return (
    <div className="group relative overflow-hidden py-1">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-neutral-50 to-transparent dark:from-neutral-950 sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-neutral-50 to-transparent dark:from-neutral-950 sm:w-28" />
      <motion.div
        className="flex w-max gap-2.5 group-hover:[animation-play-state:paused]"
        animate={{ x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
        transition={{ duration, ease: 'linear', repeat: Infinity }}
      >
        {row.map((t, i) => (
          <span
            key={i}
            className="shrink-0 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-300"
          >
            <span className="mr-2 text-brand-500">●</span>
            {t}
          </span>
        ))}
      </motion.div>
    </div>
  )
}
