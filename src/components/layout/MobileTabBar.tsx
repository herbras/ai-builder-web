import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  Article,
  BookOpenText,
  Books,
  ChatCircleDots,
  Compass,
  DotsThreeOutline,
  House,
  IdentificationCard,
  MapTrifold,
  MonitorPlay,
  Robot,
  Sparkle,
  SquaresFour,
  Stack,
  UserCircle,
  Wrench,
  type IconProps,
} from '@phosphor-icons/react'
import { useEffect, useMemo, useRef, useState, type ComponentType } from 'react'
import { LEARN_NAV } from '../../lib/learn-nav'

type TabKey = 'home' | 'learn' | 'resources' | 'community' | 'menu'

const TAB_ROUTES: Record<Exclude<TabKey, 'menu'>, string[]> = {
  home: ['/'],
  learn: ['/dashboard', '/kenalan', '/week', '/sesi', '/journey', '/setup', '/workshop', '/mentoring'],
  resources: ['/tooling', '/artikel', '/skills', '/kenalan/skills', '/playbook', '/aku', '/agent', '/promos', '/prototyping'],
  community: ['/komunitas'],
}

const TABS: Array<{
  key: TabKey
  href?: string
  label: string
  icon: ComponentType<IconProps>
}> = [
  { key: 'home', href: '/', label: 'Beranda', icon: House },
  { key: 'learn', href: '/dashboard', label: 'Belajar', icon: BookOpenText },
  { key: 'resources', href: '/tooling', label: 'Resource', icon: Books },
  { key: 'community', href: '/komunitas', label: 'Komunitas', icon: ChatCircleDots },
  { key: 'menu', label: 'Menu', icon: DotsThreeOutline },
]

const ICONS: Record<string, ComponentType<IconProps>> = {
  dashboard: SquaresFour,
  hello: IdentificationCard,
  roadmap: MapTrifold,
  course: BookOpenText,
  workshop: MonitorPlay,
  mentoring: ChatCircleDots,
  article: Article,
  skills: Sparkle,
  pack: Stack,
  playbook: Compass,
  aku: IdentificationCard,
  agent: Robot,
}

const EXTRA_LINKS = [
  { href: '/setup', label: 'Setup perangkat', icon: Wrench },
  { href: '/profile', label: 'Profil & akun', icon: UserCircle },
]

function resolveTab(path: string): Exclude<TabKey, 'menu'> | null {
  const match = Object.entries(TAB_ROUTES)
    .flatMap(([key, routes]) => routes.map((route) => ({ key, route })))
    .filter(({ route }) => route === '/' ? path === '/' : path === route || path.startsWith(route + '/'))
    .sort((a, b) => b.route.length - a.route.length)[0]
  return (match?.key as Exclude<TabKey, 'menu'> | undefined) ?? null
}

export default function MobileTabBar({ currentPath: initialPath = '/' }: { currentPath?: string }) {
  const [path, setPath] = useState(initialPath)
  const [open, setOpen] = useState(false)
  const sheetRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const activeTab = useMemo(() => resolveTab(path), [path])
  const bestMenuMatch = useMemo(
    () => LEARN_NAV
      .flatMap((group) => group.items.map((item) => item.href))
      .filter((href) => path === href || path.startsWith(href + '/'))
      .sort((a, b) => b.length - a.length)[0],
    [path],
  )

  useEffect(() => {
    const sync = () => {
      setPath(window.location.pathname)
      setOpen(false)
    }
    sync()
    document.addEventListener('astro:after-swap', sync)
    document.addEventListener('astro:page-load', sync)
    return () => {
      document.removeEventListener('astro:after-swap', sync)
      document.removeEventListener('astro:page-load', sync)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    const sheet = sheetRef.current
    const focusable = () => Array.from(sheet?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [])
    sheet?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        return
      }
      if (event.key !== 'Tab') return
      const items = focusable()
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      previous?.focus()
    }
  }, [open])

  return (
    <>
      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Tutup menu"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[68] bg-neutral-950/55 backdrop-blur-[2px] lg:hidden"
            />
            <motion.div
              id="mobile-more-menu"
              ref={sheetRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-label="Semua navigasi"
              initial={reduceMotion ? false : { opacity: 0, y: 36, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.985 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-3 z-[69] max-h-[min(68dvh,620px)] overflow-y-auto rounded-[28px] border border-white/10 bg-[oklch(0.16_0.008_160/0.97)] px-2 pb-3 pt-2 shadow-[0_24px_80px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)] outline-none lg:hidden"
              style={{ bottom: 'calc(env(safe-area-inset-bottom) + 88px)' }}
            >
              <div className="mx-auto mb-2 h-1 w-9 rounded-full bg-white/18" aria-hidden="true" />
              <div className="flex items-center justify-between px-3 pb-2 pt-1">
                <div>
                  <p className="text-[17px] font-semibold tracking-[-0.02em] text-neutral-50">Mau ke mana?</p>
                  <p className="mt-0.5 text-xs text-neutral-400">Pilih materi atau fitur yang kamu butuhkan.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="min-h-11 rounded-full px-3 text-sm font-medium text-neutral-300 outline-none transition-colors active:bg-white/10 focus-visible:ring-2 focus-visible:ring-brand-300/70"
                >
                  Selesai
                </button>
              </div>

              {LEARN_NAV.map((group) => (
                <section key={group.heading} className="py-1" aria-labelledby={`mobile-nav-${group.heading.replaceAll(' ', '-').toLowerCase()}`}>
                  <h2 id={`mobile-nav-${group.heading.replaceAll(' ', '-').toLowerCase()}`} className="px-3 pb-1.5 pt-2 text-[11px] font-medium text-neutral-500">
                    {group.heading}
                  </h2>
                  <div className="overflow-hidden rounded-[18px] bg-white/[0.045]">
                    {group.items.map((item, index) => {
                      const ItemIcon = ICONS[item.icon] ?? Compass
                      const active = bestMenuMatch === item.href
                      return (
                        <a
                          key={item.href}
                          href={item.href}
                          aria-current={active ? 'page' : undefined}
                          className={`relative flex min-h-12 items-center gap-3 px-3 text-[15px] transition-colors active:bg-white/10 ${active ? 'text-brand-300' : 'text-neutral-100'} ${index > 0 ? 'before:absolute before:inset-x-12 before:top-0 before:h-px before:bg-white/[0.07]' : ''}`}
                        >
                          <ItemIcon size={21} weight={active ? 'fill' : 'regular'} aria-hidden="true" />
                          <span className="flex-1">{item.label}</span>
                          {item.badge && <span className="text-xs text-neutral-500">{item.badge}</span>}
                        </a>
                      )
                    })}
                  </div>
                </section>
              ))}

              <section className="py-1" aria-labelledby="mobile-nav-account">
                <h2 id="mobile-nav-account" className="px-3 pb-1.5 pt-2 text-[11px] font-medium text-neutral-500">Lainnya</h2>
                <div className="overflow-hidden rounded-[18px] bg-white/[0.045]">
                  {EXTRA_LINKS.map((item, index) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className={`relative flex min-h-12 items-center gap-3 px-3 text-[15px] text-neutral-100 transition-colors active:bg-white/10 ${index > 0 ? 'before:absolute before:inset-x-12 before:top-0 before:h-px before:bg-white/[0.07]' : ''}`}
                    >
                      <item.icon size={21} aria-hidden="true" />
                      <span>{item.label}</span>
                    </a>
                  ))}
                </div>
              </section>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <nav
        aria-label="Navigasi utama mobile"
        className="fixed inset-x-2 z-[70] mx-auto max-w-md lg:hidden"
        style={{ bottom: 'calc(env(safe-area-inset-bottom) + 8px)' }}
      >
        <div className="grid h-[68px] grid-cols-5 items-center rounded-[25px] border border-white/[0.11] bg-[oklch(0.15_0.008_160/0.82)] px-1.5 shadow-[0_18px_55px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-2xl backdrop-saturate-150 supports-[not_(backdrop-filter:blur(1px))]:bg-neutral-900">
          {TABS.map((tab) => {
            const active = tab.key === 'menu' ? open : activeTab === tab.key
            const TabIcon = tab.icon
            const content = (
              <>
                {active && (
                  <motion.span
                    layoutId="mobile-tab-active"
                    transition={{ duration: reduceMotion ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-1.5 inset-y-1 rounded-[18px] bg-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                    aria-hidden="true"
                  />
                )}
                <TabIcon className="relative" size={22} weight={active ? 'fill' : 'regular'} aria-hidden="true" />
                <span className="relative text-[10px] font-medium leading-none tracking-[-0.01em]">{tab.label}</span>
              </>
            )

            const className = `relative flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 rounded-[19px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand-400/80 ${active ? 'text-brand-300' : 'text-neutral-400 active:text-neutral-100'}`
            return tab.href ? (
              <a key={tab.key} href={tab.href} aria-current={active ? 'page' : undefined} className={className}>
                {content}
              </a>
            ) : (
              <button key={tab.key} type="button" aria-expanded={open} aria-controls="mobile-more-menu" onClick={() => setOpen((value) => !value)} className={className}>
                {content}
              </button>
            )
          })}
        </div>
      </nav>
    </>
  )
}
