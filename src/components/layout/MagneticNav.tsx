import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import UserMenu from '../interactive/UserMenu';

interface NavItem {
  href: string;
  label: string;
  mobilePrimary?: boolean;
}

const NAV: NavItem[] = [
  { href: '/dashboard', label: 'Belajar', mobilePrimary: true },
  { href: '/komunitas', label: 'Komunitas', mobilePrimary: true },
  { href: '/artikel', label: 'Artikel' },
  { href: '/skills', label: 'Skills' },
  { href: '/setup', label: 'Setup' },
];

interface Props {
  currentWeek?: number;
  currentPath?: string;
}

export default function MagneticNav({ currentWeek, currentPath: initialPath = '/' }: Props) {
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const [hover, setHover] = useState<number | null>(null);
  const [reduced, setReduced] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  // currentPath kept in state so nav stays accurate when component is
  // `transition:persist`-ed across SPA-style navigations (Astro view transitions).
  const [currentPath, setCurrentPath] = useState(initialPath);

  // Listen for Astro's view-transition swap events, sync path to URL.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const sync = () => setCurrentPath(window.location.pathname);
    sync();
    document.addEventListener('astro:after-swap', sync);
    document.addEventListener('astro:page-load', sync);
    return () => {
      document.removeEventListener('astro:after-swap', sync);
      document.removeEventListener('astro:page-load', sync);
    };
  }, []);

  const activeIdx = NAV.findIndex(
    (n) => currentPath === n.href || currentPath.startsWith(n.href + '/')
  );

  const x = useSpring(0, { stiffness: 420, damping: 38, mass: 0.9 });
  const w = useSpring(0, { stiffness: 420, damping: 38, mass: 0.9 });
  const o = useSpring(0, { stiffness: 280, damping: 24 });

  const vx = useVelocity(x);
  const stretch = useTransform(vx, [-2000, 0, 2000], [1.08, 1, 1.08]);

  const { scrollY } = useScroll();
  const bgAlpha = useTransform(scrollY, [0, 120], [0.55, 0.82]);
  const borderAlpha = useTransform(scrollY, [0, 120], [0.06, 0.12]);
  const shadowAlpha = useTransform(scrollY, [0, 120], [0.04, 0.10]);
  const padTop = useTransform(scrollY, [0, 80], [12, 6]);

  useEffect(() => {
    setHydrated(true);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const positionIndicator = useCallback(
    (idx: number | null, instant = false) => {
      const target = idx ?? activeIdx;
      if (target < 0 || !listRef.current) {
        if (instant || reduced) o.jump(0);
        else o.set(0);
        return;
      }
      const item = itemRefs.current[target];
      if (!item) return;
      const itemRect = item.getBoundingClientRect();
      const listRect = listRef.current.getBoundingClientRect();
      const newX = itemRect.left - listRect.left;
      const newW = itemRect.width;
      if (instant || reduced) {
        x.jump(newX);
        w.jump(newW);
        o.jump(1);
      } else {
        x.set(newX);
        w.set(newW);
        o.set(1);
      }
    },
    [activeIdx, reduced, x, w, o]
  );

  useEffect(() => {
    positionIndicator(hover, !hydrated);
  }, [hover, activeIdx, hydrated, positionIndicator]);

  useEffect(() => {
    const onResize = () => positionIndicator(hover, true);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [hover, positionIndicator]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLUListElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' ? 1 : -1;
    const focused = document.activeElement;
    const idx = itemRefs.current.findIndex((a) => a === focused);
    if (idx === -1) return;
    const next = (idx + dir + NAV.length) % NAV.length;
    itemRefs.current[next]?.focus();
  };

  return (
    <motion.header
      style={{ paddingTop: reduced ? 12 : padTop }}
      className="sticky top-0 z-50 hidden px-3 lg:block lg:px-4"
    >
      <motion.div
        style={{
          ['--bg-a' as string]: bgAlpha,
          ['--border-a' as string]: borderAlpha,
          ['--shadow-a' as string]: shadowAlpha,
        }}
        className="
          relative mx-auto flex h-12 max-w-3xl items-center justify-between gap-2 sm:gap-3
          rounded-full pl-3 pr-1.5
          backdrop-blur-xl backdrop-saturate-150
          bg-[rgb(255_255_255/var(--bg-a))]
          dark:bg-[rgb(10_10_10/var(--bg-a))]
          border border-[rgb(0_0_0/var(--border-a))]
          dark:border-[rgb(255_255_255/var(--border-a))]
          shadow-[0_8px_32px_-12px_rgb(0_0_0/var(--shadow-a))]
          transition-[background-color,border-color] duration-100
        "
      >
        <a
          href="/"
          aria-label="AI Builder bareng Ibrahim — Beranda"
          className="group flex shrink-0 items-center gap-2 rounded-lg text-sm font-semibold text-neutral-900 transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/30 dark:text-neutral-50 dark:focus-visible:ring-neutral-50/30"
        >
          <span aria-hidden="true" className="inline-flex h-9 w-8 items-end justify-center">
            <img src="/images/ibrahim/peace.webp" alt="" width={497} height={493} className="h-9 w-9 object-contain drop-shadow-sm transition-transform duration-200 group-hover:rotate-2 group-hover:scale-105 motion-reduce:transition-none" />
          </span>
          <span className="hidden sm:inline tracking-tight">Bareng Ibrahim</span>
        </a>

        <nav
          aria-label="Navigasi utama"
          onMouseLeave={() => setHover(null)}
          className="relative min-w-0"
        >
          <ul
            ref={listRef}
            onKeyDown={onKeyDown}
            className="relative flex items-center"
          >
            <motion.span
              aria-hidden="true"
              style={{
                x,
                width: w,
                opacity: o,
                scaleX: reduced ? 1 : stretch,
              }}
              className="pointer-events-none absolute inset-y-0 left-0 rounded-full bg-neutral-900/[0.06] dark:bg-neutral-50/[0.10]"
            />
            {NAV.map((item, i) => {
              const isActive = activeIdx === i;
              const isLit = isActive || hover === i;
              return (
                <li
                  key={item.href}
                  onMouseEnter={() => setHover(i)}
                  className={`relative ${item.mobilePrimary || isActive ? '' : 'hidden sm:block'}`}
                >
                  <a
                    ref={(el) => {
                      itemRefs.current[i] = el;
                    }}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onFocus={() => setHover(i)}
                    className={`
                      relative inline-flex items-center px-3 py-1.5 rounded-full
                      text-[13px] font-medium tracking-tight whitespace-nowrap
                      transition-colors duration-200
                      focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/30 dark:focus-visible:ring-neutral-50/30
                      ${isLit ? 'text-neutral-900 dark:text-neutral-50' : 'text-neutral-500 dark:text-neutral-400'}
                    `}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 pl-1">
          {currentWeek != null && (
            <span
              aria-label={`Minggu ${currentWeek}`}
              className="hidden sm:inline rounded-full bg-neutral-900/[0.06] dark:bg-neutral-50/[0.08] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400"
            >
              W{currentWeek}
            </span>
          )}
          <UserMenu />
        </div>
      </motion.div>
    </motion.header>
  );
}
