import { cn } from '../../lib/utils'
import { SpotlightCard, Arrow } from './SpotlightCard'

// Track cards for the dashboard, built on the reusable monochrome
// mouse-follow SpotlightCard (Aceternity-style hover).

export type Track = {
  href: string
  eyebrow: string
  title: string
  desc: string
  count: string
  sub?: string
  feature?: boolean
  image: string
}

export default function DashboardTracks({ primary, explore }: { primary: Track[]; explore: Track[] }) {
  return (
    <>
      <section className="mt-12">
        <div className="mb-5 flex items-baseline justify-between border-b border-neutral-200 pb-3 dark:border-neutral-800">
          <h2 className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">Jalur yang kami siapkan</h2>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-400">Pilih sesuai ritmemu</span>
        </div>
        <div className="grid gap-3 lg:grid-cols-3">
          {primary.map((t) => (
            <SpotlightCard key={t.href} href={t.href} className={cn(t.feature && 'lg:col-span-2')}>
              <div className="aspect-[16/10] overflow-hidden border-b border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900">
                <img src={t.image} alt="" width={1344} height={768} loading="lazy" className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover/card:scale-[1.025] motion-reduce:transition-none" />
              </div>
              <div className={cn('flex flex-1 flex-col justify-between p-6', t.feature && 'lg:p-8')}>
              <div>
                <div className="mark-row mb-3">
                  <span className="mark-dot" />
                  <span className="mark-label">{t.eyebrow}</span>
                </div>
                <h3 className={cn('mb-2 font-semibold leading-snug tracking-tight text-neutral-900 dark:text-neutral-50', t.feature ? 'text-2xl sm:text-3xl' : 'text-lg')}>
                  {t.title}
                </h3>
                <p className="max-w-md text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{t.desc}</p>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
                  {t.count}
                  {t.sub && <><span className="text-neutral-300 dark:text-neutral-700">·</span>{t.sub}</>}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-700 transition-colors group-hover/card:text-neutral-900 dark:text-neutral-300 dark:group-hover/card:text-neutral-50">
                  Buka <Arrow className="h-4 w-4 transition-transform group-hover/card:translate-x-0.5" />
                </span>
              </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <div className="mb-5 flex items-baseline justify-between border-b border-neutral-200 pb-3 dark:border-neutral-800">
          <h2 className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">Materi lainnya</h2>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-400">Buka kapan aja</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {explore.map((t) => (
            <SpotlightCard key={t.href} href={t.href}>
              <div className="aspect-video overflow-hidden border-b border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900">
                <img src={t.image} alt="" width={1344} height={768} loading="lazy" className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover/card:scale-[1.025] motion-reduce:transition-none" />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">{t.eyebrow}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500">{t.count}</span>
                </div>
                <h3 className="mb-1 text-base font-semibold leading-snug text-neutral-900 transition-colors group-hover/card:text-neutral-600 dark:text-neutral-50 dark:group-hover/card:text-neutral-300">
                  {t.title}
                </h3>
                <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">{t.desc}</p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 transition-colors group-hover/card:text-neutral-900 dark:text-neutral-400 dark:group-hover/card:text-neutral-100">
                Buka <Arrow className="h-3.5 w-3.5 transition-transform group-hover/card:translate-x-0.5" />
              </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>
    </>
  )
}
