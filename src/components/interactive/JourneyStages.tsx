import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { feedback } from '../../lib/feedback';

/**
 * JourneyStages — 4 scroll-revealed steps, each with an SVG illustration that
 * evolves the same dot/line vocabulary toward the final lightning-bolt shape.
 *
 * Design principles (from Shopify Design teardown):
 *   - Spectrum thinking: each stage adds ONE variable to the previous.
 *     Stage 1 = 5 dots. Stage 2 = + center node + lines. Stage 3 = + orbit.
 *     Stage 4 = + signature shape (bolt).
 *   - Shape language consistency: dot + line throughout, never new vocab.
 *   - Parameter-as-narrative: viewport intersection drives visual intensity.
 *
 * Anti-slop: SVG (declarative + accessible) for the geometry; framer-motion
 * only for stagger timing. CSS classes from global.css carry the rest.
 */

const TOOLS: Array<{ id: string; label: string; cx: number; cy: number }> = [
  { id: 'claude',    label: 'Claude Code', cx: 50,  cy: 70 },
  { id: 'kimi',      label: 'Kimi CLI',    cx: 130, cy: 50 },
  { id: 'bun',       label: 'Bun',         cx: 220, cy: 70 },
  { id: 'obsidian',  label: 'Obsidian',    cx: 300, cy: 60 },
  { id: 'excalidraw',label: 'Excalidraw',  cx: 380, cy: 90 },
];

const CENTER_X = 215;
const CENTER_Y = 200;

const SPESIALIS = [
  { id: 'manager',     label: 'Manager',     cx: 215, cy: 80 },
  { id: 'spesialis-1', label: 'Spesialis #1', cx: 100, cy: 240 },
  { id: 'spesialis-2', label: 'Spesialis #2', cx: 330, cy: 240 },
];

export default function JourneyStages() {
  return (
    <div className="relative">
      <Stage1Tools />
      <Stage2Aku />
      <Stage3Agent />
      <Stage4Ship />
    </div>
  );
}

// ─── COMMON STAGE SHELL ──────────────────────────────────────────────────

function Stage({
  id,
  step,
  title,
  body,
  cta,
  children,
}: {
  id: string;
  step: string;
  title: React.ReactNode;
  body: React.ReactNode;
  cta?: { href: string; label: string };
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35, once: true });

  return (
    <section id={id} ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Copy column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mark-row mb-4">
            <span className="mark-dot"></span>
            <span className="mark-label">{step}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-semibold text-neutral-50 tracking-tight leading-[1.1] mb-5">
            {title}
          </h2>
          <p className="text-base sm:text-lg text-neutral-300 leading-relaxed mb-6">
            {body}
          </p>
          {cta && (
            <a
              href={cta.href}
              onClick={() => feedback.tap()}
              className="press-scale inline-flex items-center gap-2 rounded-xl border border-neutral-700 bg-neutral-900/60 px-4 py-2.5 text-sm font-semibold text-neutral-100 hover:border-neutral-500 transition-colors"
            >
              {cta.label}
              <span aria-hidden>→</span>
            </a>
          )}
        </motion.div>

        {/* Illustration column — `inView` propagates via `data-active` so the
            SVG keyframes start exactly when the stage enters view. */}
        <motion.div
          data-active={inView}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="relative aspect-[4/3] w-full"
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}

// ─── STAGE 1: TOOLS ──────────────────────────────────────────────────────

function Stage1Tools() {
  return (
    <Stage
      id="step-1"
      step="Step 1 · Pasang"
      title={
        <>
          Alatnya dulu.<br />
          <span className="text-neutral-500">30 menit, sekali jalan.</span>
        </>
      }
      body="Claude Code, Kimi CLI, Bun, Obsidian, Excalidraw. Semua gratis atau punya free tier. Bukan SaaS subscription — utility. Lo install, lo punya."
      cta={{ href: '/setup', label: 'Lihat panduan setup' }}
    >
      <svg viewBox="0 0 430 260" className="w-full h-full" aria-hidden>
        {/* Faint constellation lines waiting to be drawn — establishes that
            something will connect later. Stage 1 doesn't draw them yet. */}
        <ToolDots stagger />
      </svg>
    </Stage>
  );
}

// ─── STAGE 2: AKU.MD ─────────────────────────────────────────────────────

function Stage2Aku() {
  return (
    <Stage
      id="step-2"
      step="Step 2 · Konteks"
      title={
        <>
          Bangun aku.md.<br />
          <span className="text-neutral-500">Biar AI tau lo.</span>
        </>
      }
      body="3-5 topik tentang lo — bahan, sikap, suara, sisi manusiawi. Interview chat-style, AI tanya follow-up. Pulang bawa file markdown yang bisa lo paste ke AI manapun biar output-nya kerasa lo, bukan slop."
      cta={{ href: '/aku', label: 'Mulai aku.md' }}
    >
      <svg viewBox="0 0 430 320" className="w-full h-full" aria-hidden>
        {/* Lines draw FROM tools INTO center. Path animation via dasharray. */}
        {TOOLS.map((t, i) => (
          <line
            key={t.id}
            x1={t.cx}
            y1={t.cy}
            x2={CENTER_X}
            y2={CENTER_Y}
            stroke="currentColor"
            strokeWidth="1"
            className="text-neutral-700 journey-line"
            style={{ animationDelay: `${600 + i * 120}ms` }}
          />
        ))}
        <ToolDots />
        {/* Center node = aku.md */}
        <g className="journey-pop" style={{ animationDelay: '1200ms' }}>
          <circle cx={CENTER_X} cy={CENTER_Y} r="22" fill="currentColor" className="text-neutral-50" />
          <text
            x={CENTER_X}
            y={CENTER_Y + 4}
            textAnchor="middle"
            className="fill-neutral-900 font-mono text-[10px]"
          >
            aku.md
          </text>
        </g>
      </svg>
    </Stage>
  );
}

// ─── STAGE 3: AGENT.MD ───────────────────────────────────────────────────

function Stage3Agent() {
  return (
    <Stage
      id="step-3"
      step="Step 3 · Tim"
      title={
        <>
          Desain agent.md.<br />
          <span className="text-neutral-500">Manager + Spesialis.</span>
        </>
      }
      body="Kalau aku.md adalah konteks lo, agent.md adalah tim yang ngerjain bareng lo. Manager nge-delegate, Spesialis ngerjain, lo yang QA. AI yang nyusun synthesis-nya — lo tinggal tweak."
      cta={{ href: '/agent', label: 'Mulai agent.md' }}
    >
      <svg viewBox="0 0 430 360" className="w-full h-full" aria-hidden>
        {/* Soft halo around center — "system is alive now" */}
        <circle
          cx={CENTER_X}
          cy={200}
          r="120"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="2 6"
          className="text-neutral-800 journey-orbit"
        />

        {/* aku.md center, smaller — agents now have center stage */}
        <circle cx={CENTER_X} cy={200} r="14" fill="currentColor" className="text-neutral-300" />
        <text
          x={CENTER_X}
          y={203}
          textAnchor="middle"
          className="fill-neutral-900 font-mono text-[7px]"
        >
          aku.md
        </text>

        {/* Lines aku.md → agents */}
        {SPESIALIS.map((a, i) => (
          <line
            key={a.id}
            x1={CENTER_X}
            y1={200}
            x2={a.cx}
            y2={a.cy}
            stroke="currentColor"
            strokeWidth="1"
            className="text-neutral-600 journey-line"
            style={{ animationDelay: `${300 + i * 150}ms` }}
          />
        ))}

        {/* Agent nodes */}
        {SPESIALIS.map((a, i) => (
          <g key={a.id} className="journey-pop" style={{ animationDelay: `${500 + i * 150}ms` }}>
            <circle cx={a.cx} cy={a.cy} r="16" fill="currentColor" className="text-neutral-50" />
            <text
              x={a.cx}
              y={a.cy + 32}
              textAnchor="middle"
              className="fill-neutral-300 font-mono text-[10px]"
            >
              {a.label}
            </text>
          </g>
        ))}
      </svg>
    </Stage>
  );
}

// ─── STAGE 4: SHIP ───────────────────────────────────────────────────────

function Stage4Ship() {
  // Lightning bolt vertices in viewBox 200×320.
  // Top-right → mid-left → tuck right → bottom-left → mid-right → tuck left → close.
  const BOLT_PATH =
    'M 130 10 L 50 160 L 95 160 L 60 310 L 165 145 L 115 145 Z';

  return (
    <Stage
      id="step-4"
      step="Step 4 · Ship"
      title={
        <>
          Kirim ke dunia.<br />
          <span className="text-neutral-500">Bukan latihan doang.</span>
        </>
      }
      body="Pulang bawa output yang bener-bener lo punya nama-nya — post, deck, essay, video, mini-app. Bukan tutorial follow-along. Yang lo build, lo ship, lo defend."
      cta={{ href: '/sesi', label: 'Lihat sesinya' }}
    >
      <svg viewBox="0 0 200 320" className="w-full h-full" aria-hidden>
        {/* Dot field around the bolt — old constellation residue */}
        <ConstellationField />

        {/* The bolt itself: stroke draws first, then fills. */}
        <path
          d={BOLT_PATH}
          fill="currentColor"
          className="text-neutral-50 journey-bolt-fill"
        />
        <path
          d={BOLT_PATH}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="miter"
          className="text-neutral-50 journey-bolt-stroke"
        />
      </svg>
    </Stage>
  );
}

// ─── REUSABLE PARTS ──────────────────────────────────────────────────────

function ToolDots({ stagger = false }: { stagger?: boolean }) {
  return (
    <g>
      {TOOLS.map((t, i) => (
        <g
          key={t.id}
          className={stagger ? 'journey-pop' : ''}
          style={stagger ? { animationDelay: `${100 + i * 120}ms` } : undefined}
        >
          <circle cx={t.cx} cy={t.cy} r="6" fill="currentColor" className="text-neutral-50" />
          <text
            x={t.cx}
            y={t.cy + 22}
            textAnchor="middle"
            className="fill-neutral-400 font-mono text-[10px]"
          >
            {t.label}
          </text>
        </g>
      ))}
    </g>
  );
}

/** Random-ish dot field for the bolt's background — dot vocabulary again. */
function ConstellationField() {
  // Hand-placed for taste — not random. Each dot has its role.
  const dots = [
    { x: 20, y: 30, r: 1.2, o: 0.5 },
    { x: 175, y: 50, r: 1.0, o: 0.4 },
    { x: 30, y: 110, r: 0.8, o: 0.3 },
    { x: 180, y: 110, r: 1.4, o: 0.5 },
    { x: 15, y: 200, r: 1.0, o: 0.4 },
    { x: 170, y: 220, r: 0.8, o: 0.3 },
    { x: 40, y: 280, r: 1.2, o: 0.5 },
    { x: 155, y: 295, r: 1.0, o: 0.4 },
    { x: 100, y: 20, r: 0.6, o: 0.25 },
    { x: 100, y: 305, r: 0.6, o: 0.25 },
  ];
  return (
    <g>
      {dots.map((d, i) => (
        <circle
          key={i}
          cx={d.x}
          cy={d.y}
          r={d.r}
          fill="currentColor"
          className="text-neutral-400"
          opacity={d.o}
        />
      ))}
    </g>
  );
}
