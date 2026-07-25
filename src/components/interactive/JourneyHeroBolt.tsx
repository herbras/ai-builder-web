import { useEffect, useRef, useState } from 'react';

/**
 * JourneyHeroBolt — the hero is the same lightning bolt as Stage 4.
 * Dim by default. The user's cursor reveals it via an SVG radial-gradient
 * mask. No Three.js, no shaders, no fancy lib — pure SVG.
 *
 * Why this beats a generic particle field (Shopify Design teardown):
 *   #1 Progressive enhancement — SVG path is in the DOM. With JS off, you
 *      still see the faint outline. JS only enhances the reveal.
 *   #2 Spectrum thinking — the page is ONE variable: connection density.
 *      Hero = endpoint A (mostly off). Stage 4 = endpoint B (full bright).
 *   #3 Constraint-aware hack — SVG `<mask>` + radial gradient is the cheap
 *      perceptual trick. Cursor position drives the mask. No physics, no
 *      shader pass.
 *   #4 Parameter-as-narrative — cursor distance to the path = local
 *      brightness. Move along the bolt = trace it. Random move = scattered
 *      glints. The interaction IS the page's thesis: "lo yang nge-connect."
 *   #5 Shape language consistency — the EXACT same `BOLT_PATH` string is
 *      reused in JourneyStages → Stage 4. One shape, two states.
 */

const BOLT_PATH =
  'M 130 10 L 50 160 L 95 160 L 60 310 L 165 145 L 115 145 Z';
const VIEWBOX_W = 200;
const VIEWBOX_H = 320;

export default function JourneyHeroBolt() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Smoothed cursor in viewBox space. -9999 = "no cursor" (off-screen).
  const [cursor, setCursor] = useState({ x: -9999, y: -9999 });
  const targetRef = useRef({ x: -9999, y: -9999 });
  const reducedMotion = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    reducedMotion.current = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
  }, []);

  // Track real cursor → target. Animation loop lerps smoothed → target with
  // damping so the reveal trails the cursor like inertia, not a hard follow.
  useEffect(() => {
    const wrap = wrapRef.current;
    const svg = svgRef.current;
    if (!wrap || !svg) return;

    const onMove = (e: MouseEvent) => {
      const rect = wrap.getBoundingClientRect();
      // Convert client coord → SVG viewBox coord.
      const x = ((e.clientX - rect.left) / rect.width) * VIEWBOX_W;
      const y = ((e.clientY - rect.top) / rect.height) * VIEWBOX_H;
      targetRef.current = { x, y };
    };
    const onLeave = () => {
      targetRef.current = { x: -9999, y: -9999 };
    };

    window.addEventListener('mousemove', onMove);
    wrap.addEventListener('mouseleave', onLeave);

    let raf = 0;
    let last = { x: -9999, y: -9999 };
    const tick = () => {
      const t = targetRef.current;
      // Damping factor — lower = more inertia. 0.12 = noticeable trail.
      const lerp = reducedMotion.current ? 1 : 0.12;
      const next = {
        x: last.x + (t.x - last.x) * lerp,
        y: last.y + (t.y - last.y) * lerp,
      };
      // Skip state updates if we haven't moved meaningfully (perf).
      if (Math.abs(next.x - last.x) > 0.05 || Math.abs(next.y - last.y) > 0.05) {
        setCursor(next);
        last = next;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      wrap.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={wrapRef} className="absolute inset-0 pointer-events-none">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 w-full h-full"
        aria-hidden
      >
        <defs>
          {/* Cursor reveal — tight inner glow, soft outer falloff. */}
          <radialGradient
            id="cursor-reveal"
            cx={cursor.x}
            cy={cursor.y}
            r="60"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="40%" stopColor="white" stopOpacity="0.6" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>

          {/* Mask drives the bright path. Black = hide, white = show. */}
          <mask id="bolt-reveal" maskUnits="userSpaceOnUse" x="0" y="0" width={VIEWBOX_W} height={VIEWBOX_H}>
            <rect width="100%" height="100%" fill="black" />
            <rect width="100%" height="100%" fill="url(#cursor-reveal)" />
          </mask>

          {/* Soft glow filter for the revealed segment — feels electric. */}
          <filter id="bolt-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Layer 1: Always-visible faint outline (progressive enhancement
            base — works without JS). */}
        <path
          d={BOLT_PATH}
          fill="none"
          stroke="rgb(250 250 250)"
          strokeOpacity="0.07"
          strokeWidth="1.4"
          strokeLinejoin="miter"
          className="journey-hero-bolt-base"
        />

        {/* Layer 2: Faint fill — extremely low opacity, gives the shape mass. */}
        <path
          d={BOLT_PATH}
          fill="rgb(250 250 250)"
          fillOpacity="0.025"
          className="journey-hero-bolt-base"
        />

        {/* Layer 3: Bright reveal, masked by cursor radial. THIS is the
            interaction. Move cursor → segment lights up. */}
        <path
          d={BOLT_PATH}
          fill="none"
          stroke="rgb(250 250 250)"
          strokeOpacity="1"
          strokeWidth="1.6"
          strokeLinejoin="miter"
          mask="url(#bolt-reveal)"
          filter="url(#bolt-glow)"
        />

        {/* Layer 4: Bright fill, also masked — the interior of the bolt
            warms up where cursor is near. */}
        <path
          d={BOLT_PATH}
          fill="rgb(250 250 250)"
          fillOpacity="0.55"
          mask="url(#bolt-reveal)"
        />

        {/* Layer 5: Sparse path-aligned dots that always pulse softly — life
            without cursor. They use the same vocab as mark-dot/mark-arc. */}
        <PathDots />
      </svg>
    </div>
  );
}

/**
 * Dots placed at fixed t-positions along the bolt's perimeter. They pulse
 * gently regardless of cursor — gives the hero life when no cursor is
 * present (e.g., touch devices, idle viewers).
 */
function PathDots() {
  // Hand-picked positions on the bolt outline (not random — taste).
  const dots = [
    { x: 130, y: 10,  d: 0 },    // top point
    { x: 95,  y: 80,  d: 200 },
    { x: 60,  y: 145, d: 400 },
    { x: 75,  y: 175, d: 100 },
    { x: 80,  y: 240, d: 600 },
    { x: 60,  y: 310, d: 800 },  // bottom point
    { x: 110, y: 200, d: 300 },
    { x: 140, y: 175, d: 500 },
    { x: 150, y: 130, d: 700 },
    { x: 165, y: 145, d: 900 },  // mid-right point
    { x: 122, y: 70,  d: 100 },
  ];
  return (
    <g>
      {dots.map((dot, i) => (
        <circle
          key={i}
          cx={dot.x}
          cy={dot.y}
          r="1.2"
          fill="white"
          className="journey-hero-pulse"
          style={{ animationDelay: `${dot.d}ms` }}
        />
      ))}
    </g>
  );
}
