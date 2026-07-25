import { useEffect, useRef } from 'react';

/**
 * ParticleField — pure canvas 2D dot field for accent/secondary regions.
 *
 * Why canvas 2D, not Three.js? Smaller bundle, simpler, plenty for the effect.
 * Reuses the `.mark-dot` shape language: small filled circles, scaled slightly,
 * drifting with mild noise, brightening when mouse is near.
 *
 * Progressive enhancement: zero JS = empty container. Reduced-motion = static.
 */

interface Props {
  /** Number of dots. Default 60. */
  count?: number;
  /** 0–1 base brightness. Default 0.5. */
  intensity?: number;
  /** Whether dots react to mouse. Default true. */
  reactive?: boolean;
  /** Color CSS string (used both light/dark — caller picks). */
  color?: string;
}

export default function ParticleField({
  count = 60,
  intensity = 0.5,
  reactive = true,
  color = 'rgba(255,255,255,0.9)',
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
    container.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio, 2);
    let w = 0;
    let h = 0;
    let raf = 0;
    let mx = -9999;
    let my = -9999;

    type Dot = { x: number; y: number; r: number; vx: number; vy: number; phase: number };
    const dots: Dot[] = [];

    const resize = () => {
      const rect = container.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Re-seed dots if count mismatch (first run or major resize)
      if (dots.length === 0) {
        for (let i = 0; i < count; i++) {
          dots.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: 0.6 + Math.random() * 1.4,
            vx: (Math.random() - 0.5) * 0.18,
            vy: (Math.random() - 0.5) * 0.18,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }
    };

    const onMouse = (e: MouseEvent) => {
      if (!reactive) return;
      const rect = container.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
    };
    const onLeave = () => {
      mx = -9999;
      my = -9999;
    };

    resize();
    window.addEventListener('resize', resize);
    container.addEventListener('mousemove', onMouse);
    container.addEventListener('mouseleave', onLeave);

    let t0 = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(50, now - t0) / 16.67; // frame-time normalised to ~60fps step
      t0 = now;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;

      for (const d of dots) {
        // Drift
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.phase += 0.01 * dt;

        // Soft wrap
        if (d.x < -10) d.x = w + 10;
        if (d.x > w + 10) d.x = -10;
        if (d.y < -10) d.y = h + 10;
        if (d.y > h + 10) d.y = -10;

        // Mouse proximity boost (parameter-as-narrative: closer = brighter)
        let alpha = 0.25 + 0.4 * intensity + Math.sin(d.phase) * 0.1;
        if (reactive) {
          const dx = d.x - mx;
          const dy = d.y - my;
          const dist2 = dx * dx + dy * dy;
          const radius = 140;
          if (dist2 < radius * radius) {
            const pull = 1 - Math.sqrt(dist2) / radius;
            alpha = Math.min(1, alpha + pull * 0.7);
          }
        }
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      container.removeEventListener('mousemove', onMouse);
      container.removeEventListener('mouseleave', onLeave);
      if (canvas.parentNode === container) container.removeChild(canvas);
    };
  }, [count, intensity, reactive, color]);

  return <div ref={ref} className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true" />;
}
