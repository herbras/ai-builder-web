import { motion, useMotionTemplate, useMotionValue } from 'framer-motion'
import { cn } from '../../lib/utils'

/**
 * SpotlightCard — Aceternity-style mouse-follow radial glow on hover,
 * monochrome. Reusable link card used across the learning app (dashboard,
 * week list, etc).
 */
export function SpotlightCard({
  href,
  className,
  children,
}: {
  href: string
  className?: string
  children: React.ReactNode
}) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - r.left)
    mouseY.set(e.clientY - r.top)
  }
  const bg = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(22,168,115,0.16), transparent 70%)`

  return (
    <a
      href={href}
      onMouseMove={onMove}
      className={cn(
        'group/card relative flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-[0_12px_40px_-16px_rgba(0,0,0,0.25)] focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-50 dark:border-neutral-800 dark:bg-neutral-900/60 dark:hover:border-neutral-700 dark:focus-visible:ring-brand-400 dark:focus-visible:ring-offset-neutral-950 motion-reduce:transform-none motion-reduce:transition-none',
        className,
      )}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-100 group-hover/card:opacity-100 motion-reduce:transition-none"
        style={{ background: bg }}
      />
      <div className="relative flex h-full flex-col justify-between">{children}</div>
    </a>
  )
}

export const Arrow = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
  </svg>
)
