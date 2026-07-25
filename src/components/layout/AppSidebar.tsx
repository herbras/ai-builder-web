import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export type IconKey =
  | 'dashboard' | 'course' | 'roadmap' | 'journey' | 'article' | 'skills'
  | 'pack' | 'hello' | 'playbook' | 'aku' | 'agent' | 'profile' | 'logout' | 'menu' | 'close' | 'workshop' | 'mentoring'

export type NavItem = { href: string; label: string; icon: IconKey; badge?: string }
export type NavGroup = { heading: string; items: NavItem[] }

type AuthState =
  | { status: 'loading' }
  | { status: 'in'; user: { name?: string; email?: string } }
  | { status: 'out' }

export default function AppSidebar({
  groups,
  currentPath: initialPath = '/',
}: {
  groups: NavGroup[]
  currentPath?: string
}) {
  const [open, setOpen] = useState(false)
  const [auth, setAuth] = useState<AuthState>({ status: 'loading' })
  const [path, setPath] = useState(initialPath)
  const drawerRef = useRef<HTMLElement | null>(null)

  // Identity — fetched once; the sidebar is `transition:persist`ed so this
  // survives client-side navigations without re-fetching or flicker.
  useEffect(() => {
    const ctrl = new AbortController()
    fetch('/api/me', { credentials: 'include', signal: ctrl.signal })
      .then((r) => r.json())
      .then((d: { user: { name?: string; email?: string } | null }) =>
        setAuth(d.user ? { status: 'in', user: d.user } : { status: 'out' }),
      )
      .catch(() => setAuth({ status: 'out' }))
    return () => ctrl.abort()
  }, [])

  // Keep active-state accurate across Astro view transitions.
  useEffect(() => {
    const sync = () => setPath(window.location.pathname)
    sync()
    document.addEventListener('astro:after-swap', sync)
    document.addEventListener('astro:page-load', sync)
    return () => {
      document.removeEventListener('astro:after-swap', sync)
      document.removeEventListener('astro:page-load', sync)
    }
  }, [])

  // Close drawer on Escape / route change; lock scroll while open.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onNav = () => setOpen(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('astro:after-swap', onNav)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('astro:after-swap', onNav)
    }
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Focus trap: while the mobile drawer is open, keep Tab within it and restore
  // focus to the trigger on close (a11y — keyboard & screen-reader users).
  useEffect(() => {
    if (!open) return
    const prev = document.activeElement as HTMLElement | null
    const node = drawerRef.current
    const focusables = () =>
      Array.from(
        node?.querySelectorAll<HTMLElement>(
          'a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])',
        ) ?? [],
      )
    focusables()[0]?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return
      const els = focusables()
      if (!els.length) return
      const first = els[0]
      const last = els[els.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      prev?.focus?.()
    }
  }, [open])

  // Only ONE item active: the longest href that prefix-matches the path. Stops
  // /kenalan and /kenalan/skills from both lighting up on the nested route.
  const bestMatch = groups
    .flatMap((g) => g.items.map((i) => i.href))
    .filter((h) => path === h || path.startsWith(h + '/'))
    .sort((a, b) => b.length - a.length)[0]
  const isActive = (href: string) => href === bestMatch

  const inner = (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <a href="/dashboard" className="group flex min-h-20 shrink-0 items-center gap-3 px-6 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-500">
        <span aria-hidden="true" className="relative inline-flex h-3 w-3 items-center justify-center">
          <span className="absolute h-3 w-3 rounded-full bg-brand-400/20 transition-transform duration-300 group-hover:scale-150 motion-reduce:transition-none" />
          <span className="relative h-1.5 w-1.5 rounded-full bg-brand-400" />
        </span>
        <span>
          <span className="block text-[15px] font-semibold tracking-[-0.02em] text-neutral-50">Bareng Ibrahim</span>
          <span className="mt-0.5 block text-[11px] text-neutral-500">Learning space</span>
        </span>
      </a>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 pb-4 pt-1" aria-label="Navigasi belajar">
        {groups.map((g) => (
          <div key={g.heading} className="mb-5">
            <p className="px-3 pb-2 pt-1 text-[11px] font-medium tracking-[-0.01em] text-neutral-600">
              {g.heading}
            </p>
            <ul className="space-y-1">
              {g.items.map((it) => {
                const active = isActive(it.href)
                return (
                  <li key={it.href}>
                    <a
                      href={it.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'group/link relative flex min-h-11 items-center gap-3 overflow-hidden rounded-[14px] px-3 text-[14px] transition-colors',
                        active
                          ? 'font-medium text-brand-300'
                          : 'text-neutral-400 hover:bg-white/[0.045] hover:text-neutral-100',
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="sidebar-active"
                          className="absolute inset-0 rounded-[14px] bg-white/[0.075] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        />
                      )}
                      <Icon name={it.icon} className="relative h-[19px] w-[19px] shrink-0" />
                      <span className="relative truncate">{it.label}</span>
                      {it.badge && (
                        <span className="ml-auto rounded-full bg-neutral-200 px-1.5 py-0.5 font-mono text-[10px] text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400">
                          {it.badge}
                        </span>
                      )}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Help stays available without turning into another card. */}
      <div className="shrink-0 border-t border-white/[0.06] px-3 py-2">
        <a
          href="/komunitas"
          className="group/help flex min-h-12 items-center gap-3 rounded-[14px] px-3 text-neutral-400 transition-colors hover:bg-white/[0.045] hover:text-neutral-100 focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          <Icon name="mentoring" className="h-[19px] w-[19px] shrink-0" />
          <span className="min-w-0 flex-1 text-sm">Butuh bantuan?</span>
          <span aria-hidden="true" className="text-neutral-600 transition-transform duration-200 group-hover/help:translate-x-0.5 motion-reduce:transition-none">→</span>
        </a>
      </div>

      {/* Footer: identity + account */}
      <div className="shrink-0 border-t border-neutral-200 px-3 py-3 dark:border-neutral-800">
        {auth.status === 'loading' && (
          <div className="flex items-center gap-3 px-2 py-2">
            <span className="h-8 w-8 shrink-0 animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-800" />
            <span className="h-3 w-24 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
          </div>
        )}
        {auth.status === 'in' && (
          <>
            <a
              href="/profile"
              className="flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-neutral-100/60 dark:hover:bg-neutral-900/50"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-200 text-xs font-semibold text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200">
                {(auth.user.name || auth.user.email || 'A').charAt(0).toUpperCase()}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-neutral-900 dark:text-neutral-100">
                  {auth.user.name || auth.user.email || 'Akun'}
                </span>
                {auth.user.email && (
                  <span className="block truncate text-xs text-neutral-500 dark:text-neutral-500">{auth.user.email}</span>
                )}
              </span>
            </a>
            <a
              href="/logout"
              className="mt-1 flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-neutral-500 transition-colors hover:bg-neutral-100/60 hover:text-neutral-900 dark:text-neutral-500 dark:hover:bg-neutral-900/50 dark:hover:text-neutral-100"
            >
              <Icon name="logout" className="h-[18px] w-[18px] shrink-0" />
              Keluar
            </a>
          </>
        )}
        {auth.status === 'out' && (
          <a
            href={`/login?next=${encodeURIComponent(path)}`}
            className="flex items-center justify-center gap-2 rounded-lg bg-brand-500 px-3 py-2.5 text-sm font-semibold text-white shadow-sm shadow-brand-500/30 transition-opacity hover:opacity-90"
          >
            Masuk
          </a>
        )}
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop: fixed rail */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-white/[0.07] bg-[oklch(0.135_0.007_160)] lg:block">
        {inner}
      </aside>

      {/* Mobile: top bar */}
      <div className="hidden">
        <a href="/dashboard" className="flex items-center gap-2 rounded-lg focus-visible:ring-2 focus-visible:ring-brand-500">
          <span className="inline-flex h-10 w-9 items-end justify-center">
            <img src="/images/ibrahim/celebrate.webp" alt="" width={499} height={515} className="h-10 w-10 object-contain drop-shadow-sm" />
          </span>
          <span className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">Bareng Ibrahim</span>
        </a>
        <button
          onClick={() => setOpen(true)}
          aria-label="Buka menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-neutral-700 transition-colors hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-900"
        >
          <Icon name="menu" className="h-5 w-5" />
        </button>
      </div>

      {/* Mobile: drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 bg-neutral-950/40 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Menu navigasi"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 400, damping: 40 }}
              className="fixed inset-y-0 left-0 z-50 w-72 border-r border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950 lg:hidden"
            >
              <button
                onClick={() => setOpen(false)}
                aria-label="Tutup menu"
                className="absolute right-3 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-900"
              >
                <Icon name="close" className="h-5 w-5" />
              </button>
              {inner}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

// ── Minimal line-icon set (stroke, currentColor) ──────────────────────────
function Icon({ name, className }: { name: IconKey; className?: string }) {
  const p = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }
  const paths: Record<IconKey, React.ReactNode> = {
    dashboard: <><rect x="3" y="3" width="7" height="7" rx="1.5" {...p} /><rect x="14" y="3" width="7" height="7" rx="1.5" {...p} /><rect x="14" y="14" width="7" height="7" rx="1.5" {...p} /><rect x="3" y="14" width="7" height="7" rx="1.5" {...p} /></>,
    course: <><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H20v13H5.5A1.5 1.5 0 0 0 4 18.5z" {...p} /><path d="M4 18.5A1.5 1.5 0 0 1 5.5 17H20v3H5.5A1.5 1.5 0 0 1 4 18.5z" {...p} /></>,
    roadmap: <><path d="M9 4 4 6v14l5-2 6 2 5-2V4l-5 2-6-2z" {...p} /><path d="M9 4v14M15 6v14" {...p} /></>,
    journey: <><circle cx="12" cy="12" r="9" {...p} /><path d="m15.5 8.5-2 5-5 2 2-5z" {...p} /></>,
    article: <><path d="M5 3h9l5 5v13H5z" {...p} /><path d="M14 3v5h5M8 13h8M8 17h5" {...p} /></>,
    skills: <><path d="m12 3 2 5 5 2-5 2-2 5-2-5-5-2 5-2z" {...p} /></>,
    pack: <><path d="m12 3 8 4-8 4-8-4z" {...p} /><path d="m4 12 8 4 8-4M4 17l8 4 8-4" {...p} /></>,
    hello: <><circle cx="12" cy="8" r="4" {...p} /><path d="M4 21a8 8 0 0 1 16 0" {...p} /></>,
    playbook: <><rect x="5" y="3" width="14" height="18" rx="2" {...p} /><path d="M9 3v4h6V3M9 12h6M9 16h4" {...p} /></>,
    workshop: <><rect x="3" y="4" width="18" height="12" rx="2" {...p} /><path d="M12 16v4M8 20h8M8.5 10l3 2-3 2z" {...p} /></>,
    mentoring: <><path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7A8.38 8.38 0 0 1 4 11.5 8.38 8.38 0 0 1 12.5 3 8.38 8.38 0 0 1 21 11.5z" {...p} /></>,
    aku: <><rect x="3" y="5" width="18" height="14" rx="2" {...p} /><circle cx="9" cy="11" r="2" {...p} /><path d="M14 10h4M14 14H7" {...p} /></>,
    agent: <><rect x="5" y="7" width="14" height="11" rx="2" {...p} /><path d="M12 7V4M9 12h.01M15 12h.01M9 18v2M15 18v2" {...p} /></>,
    profile: <><circle cx="12" cy="8" r="4" {...p} /><path d="M5 21a7 7 0 0 1 14 0" {...p} /></>,
    logout: <><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l-5-5 5-5M5 12h12" {...p} /></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16" {...p} /></>,
    close: <><path d="M6 6l12 12M18 6 6 18" {...p} /></>,
  }
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {paths[name]}
    </svg>
  )
}
