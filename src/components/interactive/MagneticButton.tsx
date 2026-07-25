import { useEffect, useRef, type ReactNode } from 'react';

/**
 * MagneticButton — anchor with magnetic cursor pull + scale-on-hover.
 *
 * Craft notes:
 * - Progressive enhancement: pure <a> tag works without JS. Magnetic pull
 *   only activates on hover-capable, fine-pointer devices.
 * - Spectrum: pull strength continuous via cursor distance (cubic falloff).
 * - Parameter-as-narrative: "user reaches → button reaches back" — closer the
 *   cursor, more the button leans toward it. Intent rewarded.
 * - Shape language: button stays rounded-xl (sibling to other CTAs), no novel
 *   shape introduced.
 */

interface Props {
  href: string;
  target?: string;
  rel?: string;
  className?: string;
  children: ReactNode;
  /** Pixel radius around button where magnetism activates. Default 80. */
  radius?: number;
  /** Max translation as fraction of distance. Default 0.25. */
  pull?: number;
}

export default function MagneticButton({
  href,
  target,
  rel,
  className = '',
  children,
  radius = 80,
  pull = 0.25,
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof window === 'undefined') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let raf = 0;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > radius) {
        targetX = 0;
        targetY = 0;
        return;
      }
      const t = 1 - dist / radius;
      const strength = t * t * pull;
      targetX = dx * strength;
      targetY = dy * strength;
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.18;
      curY += (targetY - curY) * 0.18;
      if (Math.abs(curX) < 0.05 && Math.abs(targetX) < 0.05) curX = 0;
      if (Math.abs(curY) < 0.05 && Math.abs(targetY) < 0.05) curY = 0;
      el.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      el.style.transform = '';
    };
  }, [radius, pull]);

  return (
    <a
      ref={ref}
      href={href}
      target={target}
      rel={rel}
      className={`will-change-transform ${className}`}
    >
      {children}
    </a>
  );
}
