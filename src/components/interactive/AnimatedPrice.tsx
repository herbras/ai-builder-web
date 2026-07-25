import { useEffect, useRef, useState } from 'react';

/**
 * AnimatedPrice — count-up number that reveals when scrolled into view.
 *
 * Progressive enhancement: SSR/no-JS shows the final number directly via the
 * fallback `value` text (no flicker). Once JS hydrates and observer detects
 * viewport entry, replays the count animation.
 *
 * Reduced-motion: snap to final value, no animation.
 *
 * Parameter-as-narrative: number "reveals" itself rather than appearing
 * static — feels intentional rather than data-driven.
 */

interface Props {
  /** Final value to count to (e.g., 350000). */
  value: number;
  /** Locale for formatting. Default id-ID for IDR style "350.000". */
  locale?: string;
  /** Prefix (e.g., "IDR "). */
  prefix?: string;
  /** Animation duration ms. Default 1100. */
  durationMs?: number;
  className?: string;
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export default function AnimatedPrice({
  value,
  locale = 'id-ID',
  prefix = '',
  durationMs = 1100,
  className = '',
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  const formatter = new Intl.NumberFormat(locale);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof window === 'undefined') return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }

    let played = false;
    let raf = 0;

    const play = () => {
      if (played) return;
      played = true;
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / durationMs);
        const eased = easeOutCubic(t);
        setDisplay(Math.round(value * eased));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            // Reset to 0 then play
            setDisplay(0);
            requestAnimationFrame(play);
            obs.disconnect();
            return;
          }
        }
      },
      { threshold: 0.5 },
    );
    obs.observe(el);

    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
    };
  }, [value, durationMs]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}{formatter.format(display)}
    </span>
  );
}
