import { SpotlightCard, Arrow } from './SpotlightCard'

/**
 * KelasGrid — premium bento of class cards using the Aceternity-style
 * SpotlightCard (mouse-follow emerald glow). Flagship (available) class is a
 * wide hero card; coming-soon classes fill the rest. Each card has a visual
 * header (in-brand dot-grid + corner glow + big index) instead of being a
 * flat text box.
 */
export type KelasItem = {
  slug: string
  name: string
  blurb: string
  tags: string[]
  status: 'available' | 'coming-soon'
  href?: string
  image?: string
  imageAlt?: string
}

function VisualHeader({
  index,
  available,
  image,
  imageAlt,
  wide,
}: {
  index: number
  available: boolean
  image?: string
  imageAlt?: string
  wide: boolean
}) {
  const num = String(index + 1).padStart(2, '0')
  return (
    <div className={'relative overflow-hidden border-b border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 ' + (wide ? 'aspect-[16/9] sm:aspect-[2/1]' : 'aspect-[16/10]')}>
      {image ? (
        <img
          src={image}
          alt={imageAlt ?? ''}
          width={1200}
          height={800}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-[center_35%] transition-transform duration-300 ease-out group-hover/card:scale-[1.025] motion-reduce:transition-none"
        />
      ) : (
        <div className="dot-grid h-full w-full" aria-hidden="true" />
      )}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-950/55 via-transparent to-neutral-950/10" />
      <span className="absolute right-4 top-4 rounded-full border border-white/35 bg-neutral-950/65 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.16em] text-white backdrop-blur-sm">
        {num}
      </span>
      {available ? (
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-brand-600/90 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
          <span className="mark-dot" /> Tersedia sekarang
        </span>
      ) : (
        <span className="absolute left-4 top-4 inline-flex items-center rounded-full border border-white/30 bg-neutral-950/65 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
          Segera hadir
        </span>
      )}
    </div>
  )
}

export default function KelasGrid({ items, waUrl }: { items: KelasItem[]; waUrl: string }) {
  return (
    <div className="grid auto-rows-fr gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((c, i) => {
        const available = c.status === 'available'
        const wide = available // flagship spans 2 cols on lg → bento hierarchy
        return (
          <SpotlightCard
            key={c.slug}
            href={available ? (c.href ?? '#') : waUrl}
            className={wide ? 'sm:col-span-2' : ''}
          >
            <VisualHeader index={i} available={available} image={c.image} imageAlt={c.imageAlt} wide={wide} />
            <div className="flex flex-1 flex-col p-6">
              <h3 className="mb-2 text-lg font-semibold leading-snug tracking-tight text-neutral-900 dark:text-neutral-50">
                {c.name}
              </h3>
              <p className="mb-4 flex-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                {c.blurb}
              </p>
              {c.tags.length > 0 && (
                <div className="mb-5 flex flex-wrap gap-1.5">
                  {c.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-brand-50 px-2 py-1 text-[10px] font-medium text-brand-700 dark:bg-brand-500/12 dark:text-brand-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
              <span
                className={
                  'inline-flex items-center gap-1.5 text-sm font-semibold transition-[gap,color] duration-100 group-hover/card:gap-2.5 motion-reduce:transition-none ' +
                  (available
                    ? 'text-brand-700 dark:text-brand-300'
                    : 'text-neutral-500 dark:text-neutral-400')
                }
              >
                {available ? 'Pelajari kelas' : 'Tanya kelas ini'}
                <Arrow className="h-4 w-4" />
              </span>
            </div>
          </SpotlightCard>
        )
      })}
    </div>
  )
}
