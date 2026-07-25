/**
 * recent.ts — tracks what the learner last opened, so the dashboard can answer
 * "kapan & apa terakhir kamu pelajari". Stored in localStorage (per browser),
 * same place progress lives. No server, no account needed.
 */

export type RecentItem = {
  type: string // human label: "Sesi", "Minggu", "Artikel", "Kenalan", "Playbook"
  title: string
  href: string
  ts: number // epoch ms of last open
}

const KEY = 'recent-lessons'
const MAX = 12

export function recordLesson(item: { type: string; title: string; href: string }): void {
  if (typeof window === 'undefined' || !item.href || !item.title) return
  try {
    const list = getRecent().filter((x) => x.href !== item.href)
    list.unshift({ ...item, ts: Date.now() })
    localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX)))
  } catch {
    /* storage blocked — fail silently */
  }
}

export function getRecent(): RecentItem[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(KEY)
    const arr = raw ? JSON.parse(raw) : []
    return Array.isArray(arr) ? arr.filter((x) => x && x.href && x.title && typeof x.ts === 'number') : []
  } catch {
    return []
  }
}

/** Relative time in casual Indonesian: "baru aja", "5 menit lalu", "kemarin", "3 hari lalu". */
export function formatRelativeID(ts: number, now: number = Date.now()): string {
  const diff = Math.max(0, now - ts)
  const min = Math.floor(diff / 60000)
  const hr = Math.floor(min / 60)
  const day = Math.floor(hr / 24)
  if (min < 1) return 'baru aja'
  if (min < 60) return `${min} menit lalu`
  if (hr < 24) return `${hr} jam lalu`
  if (day === 1) return 'kemarin'
  if (day < 7) return `${day} hari lalu`
  const wk = Math.floor(day / 7)
  if (wk < 5) return `${wk} minggu lalu`
  const mo = Math.floor(day / 30)
  if (mo < 12) return `${mo} bulan lalu`
  return `${Math.floor(day / 365)} tahun lalu`
}
