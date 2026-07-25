import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  emptyAgentState,
  loadLocal,
  saveLocal,
  syncRemote,
  loadRemote,
  pickFresher,
  generateAgentMarkdown,
  buildSynthesisInput,
  cursorContext,
  advanceCursor,
  rewindCursor,
  answeredCount,
  totalQuestions,
  activeSections,
  OPTIONAL_SECTION_IDS,
  SECTIONS,
} from '../../lib/agent';
import type {
  AgentState,
  AgentPhase,
  AgentFollowup,
  AgentSynthesis,
} from '../../lib/agent';
import { feedback } from '../../lib/feedback';

export default function AgentFlow() {
  const [state, setState] = useState<AgentState>(emptyAgentState);
  const [hydrated, setHydrated] = useState(false);
  const skipNextSync = useRef(false);

  useEffect(() => {
    const local = loadLocal();
    setState(local);
    setHydrated(true);

    let alive = true;
    loadRemote().then((remote) => {
      if (!alive || !remote) return;
      const fresher = pickFresher(local, remote);
      if (fresher !== local) {
        skipNextSync.current = true;
        setState(fresher);
      }
    });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveLocal(state);
    if (skipNextSync.current) {
      skipNextSync.current = false;
      return;
    }
    const t = setTimeout(() => syncRemote(state), 800);
    return () => clearTimeout(t);
  }, [state, hydrated]);

  const update = (
    patch: Partial<AgentState> | ((s: AgentState) => Partial<AgentState>),
  ) => {
    setState((s) => {
      const p = typeof patch === 'function' ? patch(s) : patch;
      return { ...s, ...p, updatedAt: Date.now() };
    });
  };

  const setPhase = (phase: AgentPhase) => update({ phase });

  if (!hydrated) return <FlowSkeleton />;

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {state.phase === 'interview' && (
          <motion.div
            key="interview"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <InterviewPhase
              state={state}
              onAnswer={(topicId, qIndex, value) =>
                update((s) => ({
                  answers: {
                    ...s.answers,
                    [topicId]: { ...(s.answers[topicId] ?? {}), [qIndex]: value },
                  },
                }))
              }
              onSetFollowup={(topicId, qIndex, fu) =>
                update((s) => ({
                  followups: {
                    ...s.followups,
                    [topicId]: { ...(s.followups[topicId] ?? {}), [qIndex]: fu },
                  },
                }))
              }
              onToggleOptional={(sectionId) =>
                update((s) => {
                  const has = s.enabledOptionalSections.includes(sectionId);
                  if (has) feedback.tap();
                  else feedback.confirm();
                  return {
                    enabledOptionalSections: has
                      ? s.enabledOptionalSections.filter((x) => x !== sectionId)
                      : [...s.enabledOptionalSections, sectionId],
                  };
                })
              }
              onNext={() => {
                const next = advanceCursor(state);
                if (next) {
                  feedback.tap();
                  update({ cursor: next });
                } else {
                  feedback.swoosh();
                  setPhase('synthesizing');
                }
              }}
              onBack={() => {
                feedback.tap();
                const prev = rewindCursor(state);
                if (prev) update({ cursor: prev });
              }}
              onJumpToFinish={() => {
                feedback.swoosh();
                setPhase('synthesizing');
              }}
            />
          </motion.div>
        )}

        {state.phase === 'synthesizing' && (
          <motion.div
            key="synth"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <SynthesizingPhase
              state={state}
              onDone={(synthesis) => {
                feedback.chime();
                update({ synthesis, phase: 'result' });
              }}
              onSkip={() => setPhase('result')}
              onBack={() => setPhase('interview')}
            />
          </motion.div>
        )}

        {state.phase === 'result' && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <ResultPhase
              state={state}
              onUpdateSynthesis={(synthesis) => update({ synthesis })}
              onEdit={() => setPhase('interview')}
              onResynthesize={() => setPhase('synthesizing')}
              onReset={() => {
                if (confirm('Reset semua jawaban dan mulai dari awal?')) {
                  feedback.error();
                  update(() => emptyAgentState());
                }
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── INTERVIEW PHASE ─────────────────────────────────────────────────────

function InterviewPhase({
  state,
  onAnswer,
  onSetFollowup,
  onToggleOptional,
  onNext,
  onBack,
  onJumpToFinish,
}: {
  state: AgentState;
  onAnswer: (topicId: string, qIndex: number, value: string) => void;
  onSetFollowup: (
    topicId: string,
    qIndex: number,
    fu: AgentFollowup | undefined,
  ) => void;
  onToggleOptional: (sectionId: string) => void;
  onNext: () => void;
  onBack: () => void;
  onJumpToFinish: () => void;
}) {
  const ctx = useMemo(() => cursorContext(state), [state]);
  const { topic, question, globalIndex, globalTotal, section, isFirstTopicInSection } =
    ctx;
  const taRef = useRef<HTMLTextAreaElement>(null);
  const fuTaRef = useRef<HTMLTextAreaElement>(null);
  const [fuLoading, setFuLoading] = useState(false);
  const [fuError, setFuError] = useState<string | null>(null);
  const [fuCooldown, setFuCooldown] = useState(0);

  const currentValue =
    topic && question
      ? state.answers[topic.id]?.[state.cursor.questionIndex] ?? ''
      : '';
  const followup = topic
    ? state.followups[topic.id]?.[state.cursor.questionIndex]
    : undefined;

  // Drives `--answer-energy` for the glowing textarea border.
  const answerEnergy = Math.min(currentValue.trim().length / 280, 1);

  useEffect(() => {
    taRef.current?.focus();
    taRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    setFuError(null);
    setFuLoading(false);
    setFuCooldown(0);
  }, [state.cursor.topicIndex, state.cursor.questionIndex]);

  useEffect(() => {
    if (fuCooldown <= 0) return;
    const id = setInterval(() => setFuCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(id);
  }, [fuCooldown]);

  useEffect(() => {
    if (followup?.q && !followup.a) fuTaRef.current?.focus();
  }, [followup?.q]);

  const requestFollowup = async () => {
    if (!topic || !question) return;
    setFuLoading(true);
    setFuError(null);
    try {
      const r = await fetch('/api/agent/followup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topicTitle: `${section?.title ?? ''} · ${topic.title}`,
          question,
          answer: currentValue,
        }),
      });
      const data = (await r.json()) as { question?: string; message?: string };
      if (!r.ok || !data.question) {
        throw new Error(data.message ?? 'gagal generate follow-up');
      }
      onSetFollowup(topic.id, state.cursor.questionIndex, {
        q: data.question,
        a: '',
      });
      feedback.arrive();
      setFuCooldown(3);
    } catch (e) {
      feedback.error();
      setFuError(e instanceof Error ? e.message : 'gagal generate follow-up');
    } finally {
      setFuLoading(false);
    }
  };

  if (!topic || !question || !section) {
    return (
      <div className="rounded-2xl bg-white/80 dark:bg-neutral-900/70 border border-neutral-200 dark:border-neutral-800 p-6">
        <p className="text-sm text-neutral-600 dark:text-neutral-300 mb-4">
          Pertanyaan udah selesai. Lanjut ke synthesis.
        </p>
        <button
          onClick={onJumpToFinish}
          className="press-scale rounded-xl bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 px-5 py-2.5 text-sm font-semibold"
        >
          Synthesis →
        </button>
      </div>
    );
  }

  const progressPct = globalTotal === 0 ? 0 : ((globalIndex + 1) / globalTotal) * 100;
  const isLast = globalIndex + 1 >= globalTotal;

  return (
    <div>
      {/* Progress + section meta */}
      <div className="mb-6 rounded-2xl bg-white/80 dark:bg-neutral-900/70 border border-neutral-200/70 dark:border-neutral-800 shadow-beautiful-sm p-4 sm:p-5">
        <div className="flex items-center justify-between mb-3">
          <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-400">
            Interview · {globalIndex + 1} / {globalTotal}
          </p>
          <button
            onClick={onJumpToFinish}
            className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-50 transition-colors"
          >
            skip ke synthesis →
          </button>
        </div>
        <div className="h-1 rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
          <div
            className="progress-fill h-full bg-neutral-900 dark:bg-neutral-100"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <div className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
          <span className="font-medium text-neutral-700 dark:text-neutral-300">{section.title}</span>{' '}
          · {topic.title}
        </div>
      </div>

      {/* Section divider — signature mark-line + mark-arc, same vocabulary
          as the AI-thinking indicator and result page bullets. */}
      {isFirstTopicInSection && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-5 py-2"
        >
          <div className="mark-line mb-3">
            <span className="mark-arc" aria-hidden>
              <i /><i /><i />
            </span>
          </div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-400 mb-1">
            Section
          </p>
          <p className="text-base font-semibold text-neutral-900 dark:text-neutral-50">
            {section.title}
          </p>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
            {section.subtitle}
          </p>
        </motion.div>
      )}

      {/* Question card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${topic.id}-${state.cursor.questionIndex}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-5 sm:p-7"
        >
          <p className="text-base sm:text-lg leading-relaxed text-neutral-900 dark:text-neutral-50 font-medium mb-4">
            {question}
          </p>
          <textarea
            ref={taRef}
            value={currentValue}
            onChange={(e) => onAnswer(topic.id, state.cursor.questionIndex, e.target.value)}
            onKeyDown={(e) => {
              if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                e.preventDefault();
                onNext();
              }
            }}
            placeholder="Tulis spesifik. Skill ≠ &quot;good comm&quot;. Tools ≠ &quot;biasa aja&quot;. Kasih contoh konkret."
            rows={6}
            style={{ ['--answer-energy' as string]: answerEnergy }}
            className="glow-textarea w-full resize-y rounded-xl border bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 px-4 py-3 text-sm leading-relaxed placeholder:text-neutral-400 dark:placeholder:text-neutral-600"
          />
          <div className="mt-2 flex items-center justify-between gap-3 text-[10px] uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-600 min-h-[28px]">
            <span>⌘/Ctrl + Enter buat lanjut</span>
            {!followup && currentValue.trim().length >= 30 && (
              <button
                type="button"
                onClick={requestFollowup}
                disabled={fuLoading || fuCooldown > 0}
                className={[
                  'rounded-md border border-neutral-200 dark:border-neutral-700 px-2.5 py-1 normal-case tracking-normal text-[11px] font-medium text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-neutral-500 transition-colors disabled:opacity-50',
                  currentValue.trim().length >= 100
                    ? 'chip-magnetic chip-magnetic--breathing'
                    : 'chip-magnetic',
                ].join(' ')}
              >
                {fuLoading
                  ? 'AI mikir…'
                  : fuCooldown > 0
                  ? `tunggu ${fuCooldown}s…`
                  : '↓ Tanya lebih dalam'}
              </button>
            )}
          </div>

          {fuError && (
            <div className="mt-3 rounded-lg border border-red-300/40 dark:border-red-900/50 bg-red-50/50 dark:bg-red-950/30 px-3 py-2 text-xs text-red-700 dark:text-red-400">
              {fuError}
              <button
                type="button"
                onClick={requestFollowup}
                className="ml-2 underline underline-offset-2 hover:text-red-900 dark:hover:text-red-200"
              >
                coba lagi
              </button>
            </div>
          )}

          <AnimatePresence>
            {followup && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-5 overflow-hidden"
              >
                <div className="rounded-xl border border-dashed border-neutral-300 dark:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-950/40 p-4">
                  <div className="flex items-start gap-2 mb-3">
                    <span className="mt-1 inline-flex h-1.5 w-1.5 rounded-full bg-neutral-400 dark:bg-neutral-500 flex-shrink-0" />
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-500 mb-1">
                        Follow-up
                      </p>
                      <p className="text-sm sm:text-base leading-relaxed text-neutral-900 dark:text-neutral-100 italic">
                        {followup.q}
                      </p>
                    </div>
                  </div>
                  <textarea
                    ref={fuTaRef}
                    value={followup.a}
                    onChange={(e) =>
                      onSetFollowup(topic.id, state.cursor.questionIndex, {
                        q: followup.q,
                        a: e.target.value,
                      })
                    }
                    onKeyDown={(e) => {
                      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                        e.preventDefault();
                        onNext();
                      }
                    }}
                    placeholder="Bisa di-skip kalo nggak relevan."
                    rows={4}
                    className="w-full resize-y rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 px-3 py-2 text-sm leading-relaxed placeholder:text-neutral-400 dark:placeholder:text-neutral-600 focus:outline-none focus:border-neutral-400 dark:focus:border-neutral-500 transition-colors"
                  />
                  <div className="mt-2 flex items-center justify-end gap-3 text-[10px] uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-600">
                    <button
                      type="button"
                      onClick={() => {
                        feedback.tap();
                        onSetFollowup(topic.id, state.cursor.questionIndex, undefined);
                      }}
                      className="hover:text-neutral-900 dark:hover:text-neutral-50 transition-colors"
                    >
                      hapus follow-up
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>

      {/* Optional section toggle — only show when at the LAST question of the section
          before an optional one (here: end of Spesialis #1, before Spesialis #2) */}
      <OptionalSectionToggle
        state={state}
        currentSectionId={section.id}
        onToggleOptional={onToggleOptional}
      />

      {/* Nav */}
      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          onClick={onBack}
          disabled={globalIndex === 0}
          className="press-scale rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 px-4 py-2.5 text-sm font-medium hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          ← Mundur
        </button>
        <button
          onClick={onNext}
          className="press-scale rounded-xl bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 px-5 py-2.5 text-sm font-semibold"
        >
          {isLast ? 'Selesai → synthesis' : 'Lanjut →'}
        </button>
      </div>
    </div>
  );
}

/** Tiny chip rendered after the LAST question of Spesialis #1 to let user
 * opt-in to Spesialis #2 (or opt-out if they already enabled it). */
function OptionalSectionToggle({
  state,
  currentSectionId,
  onToggleOptional,
}: {
  state: AgentState;
  currentSectionId: string;
  onToggleOptional: (id: string) => void;
}) {
  // Show the toggle only when sitting on the last question of spesialis-1.
  if (currentSectionId !== 'spesialis-1') return null;
  const sec1 = SECTIONS.find((s) => s.id === 'spesialis-1');
  if (!sec1) return null;
  const lastTopic = sec1.topics[sec1.topics.length - 1];
  const topics = activeSections(state).flatMap((s) => s.topics);
  const cursorTopic = topics[state.cursor.topicIndex];
  if (!cursorTopic || cursorTopic.id !== lastTopic?.id) return null;
  if (state.cursor.questionIndex !== (lastTopic.questions.length - 1)) return null;

  const isEnabled = state.enabledOptionalSections.includes('spesialis-2');

  return (
    <div className="mt-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white/60 dark:bg-neutral-900/60 p-4">
      <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-2">
        Tim lo butuh 2 spesialis?
      </p>
      <button
        type="button"
        onClick={() => onToggleOptional('spesialis-2')}
        className="press-scale rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-1.5 text-xs font-medium text-neutral-700 dark:text-neutral-200 hover:border-neutral-400 dark:hover:border-neutral-500 transition-colors"
      >
        {isEnabled ? '− Hapus Spesialis #2' : '+ Tambah Spesialis #2'}
      </button>
    </div>
  );
}

// ─── SYNTHESIZING PHASE ──────────────────────────────────────────────────

function SynthesizingPhase({
  state,
  onDone,
  onSkip,
  onBack,
}: {
  state: AgentState;
  onDone: (synthesis: AgentSynthesis) => void;
  onSkip: () => void;
  onBack: () => void;
}) {
  const [error, setError] = useState<string | null>(null);
  const [running, setRunning] = useState(true);
  /** Bumped on each retry to re-run the effect. */
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let alive = true;
    setError(null);
    setRunning(true);
    (async () => {
      const input = buildSynthesisInput(state);
      try {
        const r = await fetch('/api/agent/synthesize', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(input),
        });
        const data = (await r.json()) as Partial<AgentSynthesis> & { message?: string };
        if (!alive) return;
        if (!r.ok) {
          feedback.error();
          setError(data.message ?? 'AI gagal nge-synthesize');
          setRunning(false);
          return;
        }
        onDone({
          manager: data.manager ?? '',
          spesialis1: data.spesialis1 ?? '',
          spesialis2: data.spesialis2 ?? '',
          workflow: data.workflow ?? '',
        });
      } catch (e) {
        if (!alive) return;
        feedback.error();
        setError(e instanceof Error ? e.message : 'AI call gagal');
        setRunning(false);
      }
    })();
    return () => {
      alive = false;
    };
    // Re-run when `attempt` changes (user clicked "coba lagi").
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt]);

  return (
    <div className="rounded-2xl bg-white/80 dark:bg-neutral-900/70 border border-neutral-200/70 dark:border-neutral-800 p-8 sm:p-12 text-center">
      {running && !error && (
        <>
          <div className="mx-auto mb-5 inline-flex">
            <span className="mark-arc mark-arc--thinking" aria-hidden>
              <i /><i /><i />
            </span>
          </div>
          <p className="text-sm text-neutral-700 dark:text-neutral-200">
            AI lagi rangkum jawaban lo jadi 4 paragraf synthesis…
          </p>
          <p className="mt-2 text-xs text-neutral-400 dark:text-neutral-500">
            Biasanya 10-30 detik. Lo bisa edit hasilnya nanti.
          </p>
        </>
      )}
      {error && (
        <>
          <p className="text-sm text-red-600 dark:text-red-400 mb-5">{error}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => setAttempt((a) => a + 1)}
              className="press-scale rounded-xl bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 px-4 py-2 text-sm font-semibold"
            >
              ↻ Coba lagi
            </button>
            <button
              onClick={onBack}
              className="press-scale rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 px-4 py-2 text-sm font-medium"
            >
              ← Balik ke interview
            </button>
            <button
              onClick={onSkip}
              className="press-scale rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 px-4 py-2 text-sm font-medium"
            >
              Lanjut tanpa synthesis →
            </button>
          </div>
        </>
      )}
    </div>
  );
}

// ─── RESULT PHASE ────────────────────────────────────────────────────────

function ResultPhase({
  state,
  onUpdateSynthesis,
  onEdit,
  onResynthesize,
  onReset,
}: {
  state: AgentState;
  onUpdateSynthesis: (synthesis: AgentSynthesis) => void;
  onEdit: () => void;
  onResynthesize: () => void;
  onReset: () => void;
}) {
  const md = useMemo(() => generateAgentMarkdown(state), [state]);
  const [copied, setCopied] = useState(false);
  const answered = answeredCount(state);
  const total = totalQuestions(state);
  const synth = state.synthesis;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(md);
      feedback.chime();
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      feedback.error();
    }
  };

  const download = () => {
    feedback.tap();
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'agent.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const updateField = (field: keyof AgentSynthesis, value: string) => {
    onUpdateSynthesis({
      manager: synth?.manager ?? '',
      spesialis1: synth?.spesialis1 ?? '',
      spesialis2: synth?.spesialis2 ?? '',
      workflow: synth?.workflow ?? '',
      [field]: value,
    });
  };

  return (
    <div>
      <div className="mb-6 rounded-2xl bg-white/80 dark:bg-neutral-900/70 border border-neutral-200/70 dark:border-neutral-800 shadow-beautiful-sm p-5 sm:p-6">
        <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-400 mb-2">
          Hasil · agent.md
        </p>
        <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-50 mb-2">
          Tim AI lo udah jadi.
        </h2>
        <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed mb-4">
          {answered} dari {total} jawaban terisi · {activeSections(state).length} sections.
          Synthesis di atas, detail lengkap di bawah. Edit langsung di bawah, perubahan auto-save.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={copy}
            className="press-scale rounded-xl bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 px-5 py-2.5 text-sm font-semibold"
          >
            {copied ? '✓ Tersalin' : 'Copy markdown'}
          </button>
          <button
            onClick={download}
            className="press-scale rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 px-5 py-2.5 text-sm font-semibold hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
          >
            Download .md
          </button>
          <button
            onClick={() => {
              feedback.swoosh();
              onEdit();
            }}
            className="press-scale rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 px-5 py-2.5 text-sm font-medium hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
          >
            ← Edit jawaban
          </button>
          <button
            onClick={() => {
              feedback.swoosh();
              onResynthesize();
            }}
            className="press-scale rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 px-5 py-2.5 text-sm font-medium hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
          >
            ↻ Ulang synthesis
          </button>
          <button
            onClick={() => {
              feedback.tap();
              onReset();
            }}
            className="ml-auto text-xs text-neutral-500 dark:text-neutral-500 hover:text-red-600 dark:hover:text-red-400 transition-colors"
          >
            Reset semua
          </button>
        </div>
      </div>

      {/* Editable synthesis */}
      {synth && (
        <div className="mb-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-5 sm:p-6 space-y-5">
          <div className="flex items-start gap-3">
            <span className="mt-1 mark-arc" aria-hidden>
              <i /><i /><i />
            </span>
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-400 mb-1">
                Synthesis · editable
              </p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Hasil rangkuman AI. Tweak biar makin "lo".
              </p>
            </div>
          </div>

          <SynthField
            label="Manager Agent"
            value={synth.manager}
            onChange={(v) => updateField('manager', v)}
            placeholder="(belum di-synthesize)"
          />
          <SynthField
            label="Spesialis Agent #1"
            value={synth.spesialis1}
            onChange={(v) => updateField('spesialis1', v)}
            placeholder="(belum di-synthesize)"
          />
          {state.enabledOptionalSections.includes('spesialis-2') && (
            <SynthField
              label="Spesialis Agent #2"
              value={synth.spesialis2}
              onChange={(v) => updateField('spesialis2', v)}
              placeholder="(belum di-synthesize)"
            />
          )}
          <SynthField
            label="Workflow tim (1 kalimat)"
            value={synth.workflow}
            onChange={(v) => updateField('workflow', v)}
            placeholder="(belum di-synthesize)"
            rows={2}
          />
        </div>
      )}

      {/* Next-step callout — agent.md done. Time to ship. Point to /sesi
          for the actual workshop sessions, with /buy as soft fallback. */}
      <div className="mb-6 rounded-2xl border border-dashed border-neutral-300/70 dark:border-neutral-700/70 bg-white/40 dark:bg-neutral-900/40 p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <span className="mt-1.5 mark-arc flex-shrink-0" aria-hidden>
            <i /><i /><i />
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-400 mb-1.5">
              Step 03 done · Step 04 next
            </p>
            <h3 className="text-base sm:text-lg font-semibold text-neutral-900 dark:text-neutral-50 mb-1.5">
              Tim AI lo udah didesain. Waktunya ship beneran.
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed mb-4">
              Paste agent.md ke Claude / ChatGPT / Anthropic Managed Agents sebagai system prompt — tim lo langsung jalan. Kalau mau di-pandu step-by-step, ikut sesi workshop-nya.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/sesi"
                onClick={() => feedback.swoosh()}
                className="press-scale inline-flex items-center gap-2 rounded-xl bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 px-4 py-2.5 text-sm font-semibold"
              >
                Lihat sesinya <span aria-hidden>→</span>
              </a>
              <a
                href="/buy"
                onClick={() => feedback.tap()}
                className="text-xs text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-50 transition-colors underline-offset-4 hover:underline"
              >
                Atau full course di /buy
              </a>
            </div>
          </div>
        </div>
      </div>

      <pre className="rounded-2xl bg-neutral-900 dark:bg-neutral-900 text-neutral-100 dark:text-neutral-100 border border-neutral-800 p-5 sm:p-6 text-xs sm:text-sm leading-relaxed overflow-x-auto whitespace-pre-wrap break-words">
        {md}
      </pre>
    </div>
  );
}

function SynthField({
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
        {label}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        placeholder={placeholder}
        className="w-full resize-y rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 px-3 py-2 text-sm leading-relaxed placeholder:text-neutral-400 dark:placeholder:text-neutral-600 focus:outline-none focus:border-neutral-400 dark:focus:border-neutral-500 transition-colors"
      />
    </div>
  );
}

// ─── HYDRATION SKELETON ──────────────────────────────────────────────────
function FlowSkeleton() {
  return (
    <div className="rounded-2xl bg-white/40 dark:bg-neutral-900/40 border border-neutral-200/50 dark:border-neutral-800/50 p-12 flex flex-col items-center justify-center min-h-[280px]">
      <span className="mark-arc mark-arc--thinking" aria-hidden>
        <i /><i /><i />
      </span>
      <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-500">
        Lagi ngangkat draft lo
      </p>
    </div>
  );
}
