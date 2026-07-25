import { useEffect, useState } from 'react';
import { feedback } from '../../lib/feedback';

/**
 * JourneyRail — sticky vertical progress rail on the right edge.
 *
 * Reads which `<section id="step-N">` is currently in view via
 * IntersectionObserver, fills the matching dot, and dims the others.
 *
 * Same dot/line vocabulary as `mark-dot` and `mark-arc` — orientation cue
 * built from the existing shape language, not a new component grammar.
 *
 * Hidden on small screens (< sm) to avoid clipping the constellation
 * illustrations. Desktop only.
 */

const STEPS = [
  { id: 'step-1', label: 'Pasang' },
  { id: 'step-2', label: 'Konteks' },
  { id: 'step-3', label: 'Tim' },
  { id: 'step-4', label: 'Ship' },
];

export default function JourneyRail() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const targets = STEPS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => !!el,
    );
    if (targets.length === 0) return;

    // Pick the section closest to the viewport center as "active". An
    // IntersectionObserver with a thin band at the middle gives a stable
    // signal even when sections overlap during transitions.
    const observer = new IntersectionObserver(
      (entries) => {
        // Among entries currently intersecting the band, pick the one whose
        // center is closest to viewport center.
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length === 0) return;
        const viewportCenter = window.innerHeight / 2;
        let bestId: string | null = null;
        let bestDist = Infinity;
        for (const e of visible) {
          const rect = e.target.getBoundingClientRect();
          const center = rect.top + rect.height / 2;
          const dist = Math.abs(center - viewportCenter);
          if (dist < bestDist) {
            bestDist = dist;
            bestId = e.target.id;
          }
        }
        if (bestId) setActive(bestId);
      },
      // Band ≈ middle 40% of viewport; tolerant during scroll.
      { rootMargin: '-30% 0px -30% 0px', threshold: 0 },
    );

    for (const t of targets) observer.observe(t);
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Journey progress"
      className="hidden lg:flex fixed top-1/2 -translate-y-1/2 right-6 xl:right-10 z-30 flex-col items-end gap-4"
    >
      {STEPS.map((s, i) => {
        const isActive = active === s.id;
        const isPast =
          active && STEPS.findIndex((x) => x.id === active) > i;
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            onClick={() => feedback.tap()}
            className="group flex items-center gap-3 select-none"
          >
            {/* Label — only visible for active step + on hover */}
            <span
              className={[
                'text-[10px] uppercase tracking-[0.3em] transition-all duration-300',
                isActive
                  ? 'text-neutral-100 opacity-100 translate-x-0'
                  : 'text-neutral-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0',
              ].join(' ')}
            >
              {String(i + 1).padStart(2, '0')} · {s.label}
            </span>

            {/* The dot itself — `mark-dot` vocabulary, animated. */}
            <span
              className={[
                'relative inline-flex items-center justify-center w-3 h-3 rounded-full transition-all duration-400',
                isActive
                  ? 'bg-neutral-50 scale-125'
                  : isPast
                  ? 'bg-neutral-400'
                  : 'bg-neutral-700',
              ].join(' ')}
            >
              {/* Pulse halo on active */}
              {isActive && (
                <span className="absolute inset-0 rounded-full bg-neutral-50 opacity-30 animate-ping" />
              )}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
