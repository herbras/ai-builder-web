import JourneyHeroBolt from './JourneyHeroBolt';
import { feedback } from '../../lib/feedback';

/**
 * JourneyHero — full-viewport opener.
 *
 * Layered, in z-order from back to front:
 *   1. `.hero-fog`   — slow-crawling monochrome blobs (CSS only, depth)
 *   2. `JourneyHeroBolt` — interactive SVG bolt (cursor reveals it)
 *   3. `.grain-overlay` — film-grain texture (premium feel)
 *   4. Vignette gradient — keeps text legible
 *   5. Hero copy + CTA — the message
 *
 * Each layer applies a single Shopify principle (see JourneyHeroBolt for #2-5).
 * Total: zero Three.js, zero shaders, ~5KB component code.
 */
export default function JourneyHero() {
  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center overflow-hidden bg-neutral-950">
      {/* Layer 1 — drifting monochrome fog. CSS only, no JS dependency. */}
      <div className="hero-fog absolute inset-0 pointer-events-none" aria-hidden />

      {/* Layer 2 — the interactive bolt. The hero's whole concept. */}
      <JourneyHeroBolt />

      {/* Layer 3 — film grain. Adds the "real" texture that flat dark UI
          needs to feel premium instead of cheap. */}
      <div className="grain-overlay" aria-hidden />

      {/* Layer 4 — vignette so the corners darken and text stays legible
          regardless of where the bolt's bright segment is. */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 0%, rgba(10,10,10,0.5) 70%, rgba(10,10,10,0.92) 100%)',
        }}
        aria-hidden
      />

      {/* Layer 5 — the message. Left-aligned, deliberate. */}
      <div className="relative mx-auto w-full max-w-6xl px-6 lg:px-12 py-20">
        <div className="max-w-2xl">
          <div className="mark-row mb-5 animate-fade-in">
            <span className="mark-dot"></span>
            <span className="mark-label">Journey · Belajar Bareng AI</span>
          </div>
          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-neutral-50 tracking-tight leading-[0.98] mb-6 animate-fade-in-up"
            style={{ animationDelay: '60ms' }}
          >
            Lo punya semua<br />
            yang dibutuhin.<br />
            <span className="text-neutral-500">Cuma belum ke-connect.</span>
          </h1>
          <p
            className="text-lg sm:text-xl text-neutral-300 leading-snug max-w-xl mb-10 animate-fade-in-up"
            style={{ animationDelay: '180ms' }}
          >
            Geser cursor lo. Bentuknya udah ada — tinggal lo bangunin.
          </p>
          <div
            className="flex items-center gap-4 animate-fade-in-up"
            style={{ animationDelay: '300ms' }}
          >
            <a
              href="#step-1"
              onClick={() => feedback.swoosh()}
              className="press-scale rounded-xl bg-neutral-50 text-neutral-900 px-5 py-3 text-sm font-semibold pointer-events-auto"
            >
              Mulai dari sini ↓
            </a>
            <a
              href="/aku"
              onClick={() => feedback.tap()}
              className="text-sm text-neutral-300 hover:text-neutral-50 transition-colors underline-offset-4 hover:underline pointer-events-auto"
            >
              atau langsung ke /aku →
            </a>
          </div>
        </div>
      </div>

      {/* Scroll cue — same dot vocab as mark-arc, vertical orientation. */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-50 animate-fade-in pointer-events-none"
        style={{ animationDelay: '500ms' }}
        aria-hidden
      >
        <span className="inline-block w-1 h-1 rounded-full bg-neutral-400" />
        <span className="inline-block w-1 h-1 rounded-full bg-neutral-400 animate-pulse" />
        <span className="inline-block w-1 h-1 rounded-full bg-neutral-400" />
      </div>
    </section>
  );
}
