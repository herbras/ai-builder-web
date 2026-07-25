import { useEffect, useState } from 'react'
import { getRecent, formatRelativeID, type RecentItem } from '../../lib/recent'
import { Arrow } from './SpotlightCard'

/**
 * "Lanjut dari terakhir" — the returning-user hero. Reads the recency log
 * (localStorage) and shows what + when the learner last opened, so they never
 * lose their place. Renders nothing until there's history (the first-time
 * DashboardProgress card covers brand-new users).
 */
export default function ContinueLearning() {
  const [items, setItems] = useState<RecentItem[] | null>(null)

  useEffect(() => {
    setItems(getRecent())
  }, [])

  if (items === null || items.length === 0) return null
  const [last, ...rest] = items
  const recent = rest.slice(0, 3)

  return (
    <div className="mb-6 animate-fade-in-up">
      <div className="mb-3 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-brand-600 dark:text-brand-400">Senang kamu balik.</p>
          <h2 className="mt-0.5 text-lg font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">Lanjut dari tempat terakhir</h2>
        </div>
        <span className="hidden text-xs text-neutral-500 dark:text-neutral-400 sm:inline">Nggak perlu mengulang dari awal.</span>
      </div>
      {/* Hero: last studied */}
      <a
        href={last.href}
        className="group block overflow-hidden rounded-2xl bg-gradient-to-br from-brand-500 to-brand-600 p-6 text-white shadow-beautiful-sm transition-shadow hover:shadow-beautiful-lg sm:p-8"
      >
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-white/90">
            {last.type}
          </span>
          <span className="text-[11px] text-white/75">Terakhir kamu buka · {formatRelativeID(last.ts)}</span>
        </div>
        <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">{last.title}</h3>
        <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 transition-colors group-hover:bg-brand-50">
          Lanjut pelan-pelan
          <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </a>

      {/* A few more, with when */}
      {recent.length > 0 && (
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {recent.map((r) => (
            <a
              key={r.href}
              href={r.href}
              className="group/item flex flex-col rounded-xl border border-neutral-200 bg-white/70 px-4 py-3 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-neutral-900/50 dark:hover:border-neutral-700"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500">
                {r.type} · {formatRelativeID(r.ts)}
              </span>
              <span className="mt-1 line-clamp-1 text-sm font-medium text-neutral-800 transition-colors group-hover/item:text-neutral-950 dark:text-neutral-200 dark:group-hover/item:text-neutral-50">
                {r.title}
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
