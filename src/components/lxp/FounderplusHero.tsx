import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'

/**
 * Full-screen video hero — structure ported from the growwithai.id hero
 * (fullscreen looping video + dark scrim + floating nav pill + giant display
 * headline + side description/CTA), re-skinned in the Founderplus brand:
 *   - Vision Purple  #7F2DBF  (primary CTA, embossed)
 *   - Growth Mint    #00EDAD  (accent on the second headline line)
 *   - Plus Jakarta Sans (already the site font)
 *   - white Founderplus logo on the dark video
 *
 * Co-brand: keeps the "AI Builder" product voice but is clearly powered by
 * Founderplus. Video lives at /hero/hero-loop.mp4 (fal.ai generated); if it
 * fails to load, a violet→mint gradient shows underneath.
 */

const CREAM = '#F4F3EA'

const fade = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

const NAV = [
  { label: 'Kelas', href: '#kelas' },
  { label: 'Harga', href: '#harga' },
  { label: 'Instruktur', href: '#instructor' },
]

export default function FounderplusHero({ waUrl = '/join' }: { waUrl?: string }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const links = [...NAV, { label: 'Komunitas', href: waUrl, external: true }]
  return (
    <section className="relative h-[100svh] min-h-[600px] w-full px-2 pt-2 sm:px-3 sm:pt-3">
      <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] bg-[linear-gradient(135deg,#1a0b2e_0%,#0a0a0a_45%,#003329_100%)] md:rounded-[2rem]">
        {/* Background video (fal.ai). Gradient above shows if it never loads. */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          poster="/hero/hero-poster.jpg"
          className="absolute inset-0 h-full w-full object-cover"
          src="/hero/hero-loop.mp4"
        />
        {/* Grain + scrims for legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.5] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
          }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-black/80" />

        <motion.img
          src="/images/ibrahim/pointing.webp"
          alt=""
          width={337}
          height={520}
          initial={reduceMotion ? false : { opacity: 0, y: 14, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 2 }}
          transition={{ delay: 0.45, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute right-[5%] top-[18%] z-10 hidden w-40 select-none drop-shadow-2xl lg:block xl:w-48"
        />

        {/* Navbar — follows the Productized Agency Template: full-width bar,
            logo left, links centered, CTA right, mobile hamburger dropdown.
            Overlaid on the hero (dark-mode styling: white text). */}
        <motion.nav
          aria-label="Navigasi utama"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 top-4 z-30 mx-auto hidden w-full lg:block lg:max-w-[calc(100%-4rem)]"
        >
          <div className="mx-auto px-5 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              {/* Ibrahim is the primary brand cue; the product stays explicit in the name. */}
              <a href="/" aria-label="AI Builder bareng Ibrahim — beranda" className="group flex shrink-0 items-center gap-2 rounded-xl focus-visible:ring-2 focus-visible:ring-white/70 lg:min-w-[11rem]">
                <span className="inline-flex h-12 w-10 items-end justify-center">
                  <img
                    src="/images/ibrahim/thumbs-up.webp"
                    alt=""
                    width={406}
                    height={523}
                    className="h-12 w-10 object-contain drop-shadow-lg transition-transform duration-200 group-hover:-rotate-2 group-hover:scale-105 motion-reduce:transition-none"
                  />
                </span>
                <span className="text-base font-semibold tracking-tight sm:text-lg" style={{ color: CREAM }}>
                  Bareng Ibrahim
                </span>
              </a>

              {/* Desktop links */}
              <div className="hidden lg:block">
                <div className="flex items-baseline gap-8">
                  {links.map((n) => (
                    <a
                      key={n.label}
                      href={n.href}
                      {...('external' in n && n.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="px-1 py-2 text-sm font-medium transition-colors hover:text-white"
                      style={{ color: 'rgba(244,243,234,0.8)' }}
                    >
                      {n.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Desktop CTA */}
              <div className="hidden items-center gap-4 lg:flex lg:min-w-[11rem] lg:justify-end">
                <a
                  href="/dashboard"
                  className="text-sm font-medium transition-colors hover:text-white"
                  style={{ color: 'rgba(244,243,234,0.8)' }}
                >
                  Masuk
                </a>
                <a
                  href="#harga"
                  className="group relative flex w-fit items-center overflow-hidden rounded-lg border border-white/20 bg-black/40 px-4 py-2 text-sm font-medium tracking-tight backdrop-blur-sm"
                  style={{ color: CREAM }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -inset-px rounded-lg bg-white/15 transition-[clip-path] duration-[400ms] ease-out [clip-path:inset(0_100%_0_0)] group-hover:[clip-path:inset(0_0_0_0)]"
                  />
                  <span className="relative">Mulai sekarang</span>
                </a>
              </div>

              {/* Mobile menu button */}
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-label="Buka menu"
                aria-expanded={menuOpen}
                className="p-2 lg:hidden"
                style={{ color: CREAM }}
              >
                {menuOpen ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-6"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-6"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
                )}
              </button>
            </div>

            {/* Mobile dropdown */}
            <div
              className={`overflow-hidden rounded-xl border border-white/10 bg-black/85 backdrop-blur-md transition-[max-height,opacity,margin] duration-200 ease-in-out lg:hidden motion-reduce:transition-none ${menuOpen ? 'mt-2 max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}
            >
              <div className="flex flex-col gap-1 p-3">
                {links.map((n) => (
                  <a
                    key={n.label}
                    href={n.href}
                    {...('external' in n && n.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg px-3 py-2 text-base font-medium transition-colors hover:bg-white/10"
                    style={{ color: 'rgba(244,243,234,0.85)' }}
                  >
                    {n.label}
                  </a>
                ))}
                <a
                  href="/dashboard"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-base font-medium transition-colors hover:bg-white/10"
                  style={{ color: 'rgba(244,243,234,0.85)' }}
                >
                  Masuk
                </a>
                <a
                  href="#harga"
                  onClick={() => setMenuOpen(false)}
                  className="mt-1 rounded-lg px-3 py-2.5 text-center text-base font-semibold text-white"
                  style={{
                    backgroundColor: '#7F2DBF',
                    boxShadow: 'inset 0 4px 4px rgba(255,255,255,0.4), inset 0 -4px 4px rgba(0,0,0,0.25)',
                  }}
                >
                  Mulai sekarang
                </a>
              </div>
            </div>
          </div>
        </motion.nav>

        {/* Bottom content */}
        <div className="absolute inset-x-0 bottom-0 px-5 pb-[calc(6.75rem+env(safe-area-inset-bottom))] sm:px-8 sm:pb-[calc(7rem+env(safe-area-inset-bottom))] md:px-12 lg:pb-10">
          <div className="grid grid-cols-12 items-end gap-4 sm:gap-6">
            {/* Headline */}
            <div className="col-span-12 lg:col-span-8">
              <motion.h1
                variants={fade}
                custom={1}
                initial="hidden"
                animate="show"
                className="font-semibold leading-[0.86] tracking-[-0.05em] text-[15vw] sm:text-[13vw] md:text-[11vw] lg:text-[8.5vw]"
                style={{ color: CREAM }}
              >
                Kuasai AI.
                <motion.span
                  variants={fade}
                  custom={2}
                  className="block leading-[0.9] tracking-[-0.045em]"
                  style={{ color: '#00EDAD' }}
                >
                  Mulai bangun.
                </motion.span>
              </motion.h1>
            </div>

            {/* Description + CTA */}
            <div className="col-span-12 flex flex-col gap-4 pb-0 sm:gap-5 lg:col-span-4 lg:pb-6">
              <motion.p
                variants={fade}
                custom={3}
                initial="hidden"
                animate="show"
                className="max-w-md text-sm leading-relaxed sm:text-base"
                style={{ color: 'rgba(244,243,234,0.82)' }}
              >
                Dari nol sampai rilis produk pertamamu, dipandu langkah demi langkah.
                Kelas AI praktis untuk orang Indonesia yang pengen <strong style={{ color: CREAM }}>bikin, bukan cuma nonton</strong>.
              </motion.p>

              <motion.div
                variants={fade}
                custom={4}
                initial="hidden"
                animate="show"
                className="flex flex-wrap items-center gap-3"
              >
                <a
                  href="#harga"
                  className="group inline-flex items-center gap-2 rounded-full py-2.5 pl-6 pr-2.5 text-sm font-semibold text-white transition-transform active:scale-[0.97]"
                  style={{
                    backgroundColor: '#7F2DBF',
                    boxShadow:
                      'inset 0 4px 4px rgba(255,255,255,0.4), inset 0 -4px 4px rgba(0,0,0,0.25)',
                  }}
                >
                  Mulai sekarang
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/30 transition-transform group-hover:translate-x-0.5">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                </a>
                <a
                  href="#kelas"
                  className="inline-flex items-center rounded-full border border-white/25 px-5 py-2.5 text-sm font-medium backdrop-blur-sm transition-colors hover:bg-white/10"
                  style={{ color: CREAM }}
                >
                  Lihat kelas
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
