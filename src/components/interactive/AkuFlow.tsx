import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CATEGORIES, SELECTION_MIN, SELECTION_MAX } from '../../data/aku';
import type { Topic } from '../../data/aku';
import { feedback } from '../../lib/feedback';
import {
  emptyState,
  loadLocal,
  saveLocal,
  syncRemote,
  loadRemote,
  pickFresher,
  generateMarkdown,
  selectedTopicsOrdered,
  cursorContext,
  advanceCursor,
  rewindCursor,
  answeredCount,
  totalQuestions,
} from '../../lib/aku';
import type { AkuState, Followup, Phase } from '../../lib/aku';

interface Props {
  userEmail?: string;
  userName?: string;
}

export default function AkuFlow({ userName }: Props) {
  const [state, setState] = useState<AkuState>(emptyState);
  const [hydrated, setHydrated] = useState(false);
  const skipNextSync = useRef(false);

  // Hydrate from local + remote on mount. Pick the fresher copy.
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

  // Persist to local on every change. Debounce remote sync to once per second.
  useEffect(() => {
    if (!hydrated) return;
    saveLocal(state);
    if (skipNextSync.current) {
      skipNextSync.current = false;
      return;
    }
    const t = setTimeout(() => {
      syncRemote(state);
    }, 800);
    return () => clearTimeout(t);
  }, [state, hydrated]);

  const update = (patch: Partial<AkuState> | ((s: AkuState) => Partial<AkuState>)) => {
    setState((s) => {
      const p = typeof patch === 'function' ? patch(s) : patch;
      return { ...s, ...p, updatedAt: Date.now() };
    });
  };

  const setPhase = (phase: Phase) => update({ phase });

  // Render a calm skeleton until localStorage hydrates — avoids flash of empty
  // interview state for returning users.
  if (!hydrated) return <FlowSkeleton />;

  return (
    <div className="relative">
      {/* `popLayout` keeps exiting children out of layout flow, which lets
          shared `layoutId` elements (selected TopicCard ↔ pill) morph across
          phase transitions without competing with `mode="wait"` unmount-then-
          mount sequencing. */}
      <AnimatePresence mode="popLayout">
        {state.phase === 'select' && (
          <motion.div
            key="select"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <SelectPhase
              state={state}
              onToggle={(id) =>
                update((s) => {
                  const has = s.selectedTopicIds.includes(id);
                  if (!has && s.selectedTopicIds.length >= SELECTION_MAX) {
                    feedback.error();
                    return {};
                  }
                  // Adding = confirm (upward glide). Removing = tap (sharp).
                  if (has) feedback.tap();
                  else feedback.confirm();
                  return {
                    selectedTopicIds: has
                      ? s.selectedTopicIds.filter((x) => x !== id)
                      : [...s.selectedTopicIds, id],
                  };
                })
              }
              onStart={() => {
                feedback.swoosh();
                update({
                  phase: 'interview',
                  cursor: { topicIndex: 0, questionIndex: 0 },
                });
              }}
            />
          </motion.div>
        )}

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
              onNext={() => {
                const next = advanceCursor(state);
                if (next) {
                  feedback.tap();
                  update({ cursor: next });
                } else {
                  feedback.chime();
                  setPhase('result');
                }
              }}
              onBack={() => {
                feedback.tap();
                const prev = rewindCursor(state);
                if (prev) update({ cursor: prev });
                else setPhase('select');
              }}
              onJumpToSelect={() => {
                feedback.swoosh();
                setPhase('select');
              }}
              onFinish={() => {
                feedback.chime();
                setPhase('result');
              }}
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
              userName={userName}
              onEdit={() => setPhase('interview')}
              onReset={() => {
                if (confirm('Reset semua jawaban dan mulai dari awal?')) {
                  feedback.error();
                  update(() => emptyState());
                }
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── SELECT PHASE ────────────────────────────────────────────────────────

function SelectPhase({
  state,
  onToggle,
  onStart,
}: {
  state: AkuState;
  onToggle: (topicId: string) => void;
  onStart: () => void;
}) {
  const count = state.selectedTopicIds.length;
  const canStart = count >= SELECTION_MIN && count <= SELECTION_MAX;

  return (
    <div>
      <div className="mb-8 rounded-2xl bg-white/80 dark:bg-neutral-900/70 border border-neutral-200/70 dark:border-neutral-800 shadow-beautiful-sm p-5 sm:p-6">
        <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-400 mb-2">
          Step 1 dari 3 · Pilih fokus
        </p>
        <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-50 mb-2">
          Apa yang AI perlu tau soal lo?
        </h2>
        <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
          Pilih{' '}
          <span className="font-semibold text-neutral-900 dark:text-neutral-100">
            {SELECTION_MIN}-{SELECTION_MAX} topik
          </span>{' '}
          yang menurut lo paling bikin lo "lo". Interview-nya bakal nge-deep di
          topik itu — bukan basa-basi.
        </p>
      </div>

      <div className="space-y-10">
        {CATEGORIES.map((cat) => (
          <section key={cat.id}>
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50">
                {cat.title}
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                {cat.subtitle}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {cat.topics.map((topic) => {
                const selected = state.selectedTopicIds.includes(topic.id);
                const disabled = !selected && count >= SELECTION_MAX;
                return (
                  <TopicCard
                    key={topic.id}
                    topic={topic}
                    selected={selected}
                    disabled={disabled}
                    onClick={() => onToggle(topic.id)}
                  />
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {/* Sticky bottom bar */}
      <div className="sticky bottom-4 mt-12 z-20">
        <div className="rounded-2xl bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 shadow-beautiful-lg p-4 sm:p-5 flex items-center justify-between gap-4">
          <div className="text-sm">
            <span className="font-semibold">
              {count} dari {SELECTION_MIN}-{SELECTION_MAX} dipilih
            </span>
            {!canStart && count > 0 && (
              <span className="ml-2 text-neutral-400 dark:text-neutral-500 hidden sm:inline">
                {count < SELECTION_MIN
                  ? `pilih ${SELECTION_MIN - count} lagi`
                  : `kurangi ${count - SELECTION_MAX}`}
              </span>
            )}
          </div>
          <button
            disabled={!canStart}
            onClick={onStart}
            className="press-scale rounded-xl bg-white text-neutral-900 dark:bg-neutral-900 dark:text-white px-5 py-2.5 text-sm font-semibold disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Mulai interview →
          </button>
        </div>
      </div>
    </div>
  );
}

function TopicCard({
  topic,
  selected,
  disabled,
  onClick,
}: {
  topic: Topic;
  selected: boolean;
  disabled: boolean;
  onClick: () => void;
}) {
  // Selected cards share a `layoutId` with the pill rendered in the interview
  // header. Framer-motion lerps size+position+border between the two states →
  // the card appears to *compress* into the pill on phase transition.
  // Spectrum thinking: select & interview are endpoints of one variable, not
  // two scenes. Non-selected cards have no layoutId so they fade normally.
  return (
    <motion.button
      layoutId={selected ? `topic-pill-${topic.id}` : undefined}
      type="button"
      onClick={onClick}
      disabled={disabled}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={[
        'card-interactive text-left rounded-xl border p-4 relative overflow-hidden',
        selected
          ? 'bg-neutral-900 dark:bg-neutral-100 border-neutral-900 dark:border-neutral-100 text-white dark:text-neutral-900'
          : 'bg-white/80 dark:bg-neutral-900/70 border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100',
        disabled && 'opacity-40 cursor-not-allowed',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-sm leading-tight mb-1">{topic.title}</div>
          <div
            className={[
              'text-xs leading-snug',
              selected
                ? 'text-neutral-300 dark:text-neutral-600'
                : 'text-neutral-500 dark:text-neutral-400',
            ].join(' ')}
          >
            {topic.description}
          </div>
        </div>
        <span
          className={[
            'mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0',
            selected
              ? 'bg-white text-neutral-900 dark:bg-neutral-900 dark:text-white border-white dark:border-neutral-900'
              : 'border-neutral-300 dark:border-neutral-700',
          ].join(' ')}
        >
          {selected && (
            <svg
              className="w-3 h-3"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M2 6l3 3 5-6" />
            </svg>
          )}
        </span>
      </div>
    </motion.button>
  );
}

// ─── INTERVIEW PHASE ─────────────────────────────────────────────────────

function InterviewPhase({
  state,
  onAnswer,
  onSetFollowup,
  onNext,
  onBack,
  onJumpToSelect,
  onFinish,
}: {
  state: AkuState;
  onAnswer: (topicId: string, qIndex: number, value: string) => void;
  onSetFollowup: (
    topicId: string,
    qIndex: number,
    fu: Followup | undefined,
  ) => void;
  onNext: () => void;
  onBack: () => void;
  onJumpToSelect: () => void;
  onFinish: () => void;
}) {
  const ctx = useMemo(() => cursorContext(state), [state]);
  const { topic, question, globalIndex, globalTotal } = ctx;
  const taRef = useRef<HTMLTextAreaElement>(null);
  const fuTaRef = useRef<HTMLTextAreaElement>(null);

  const [fuLoading, setFuLoading] = useState(false);
  const [fuError, setFuError] = useState<string | null>(null);
  /** Soft cooldown (sec remaining) after a successful AI follow-up. Prevents
   * mash-clicking the button & burning neurons. */
  const [fuCooldown, setFuCooldown] = useState(0);

  const currentValue =
    topic && question
      ? state.answers[topic.id]?.[state.cursor.questionIndex] ?? ''
      : '';

  const followup = topic
    ? state.followups[topic.id]?.[state.cursor.questionIndex]
    : undefined;

  // Map answer length → energy 0..1, capped at ~280 chars.
  // Drives `--answer-energy` for the glowing border.
  const answerEnergy = Math.min(currentValue.trim().length / 280, 1);

  // Auto-focus the textarea when the question changes. Reset follow-up UI.
  useEffect(() => {
    taRef.current?.focus();
    taRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    setFuError(null);
    setFuLoading(false);
    setFuCooldown(0);
  }, [state.cursor.topicIndex, state.cursor.questionIndex]);

  // Tick down the cooldown every second.
  useEffect(() => {
    if (fuCooldown <= 0) return;
    const id = setInterval(() => setFuCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(id);
  }, [fuCooldown]);

  // When the follow-up question first appears, focus its textarea.
  useEffect(() => {
    if (followup?.q && !followup.a) {
      fuTaRef.current?.focus();
    }
  }, [followup?.q]);

  const requestFollowup = async () => {
    if (!topic || !question) return;
    setFuLoading(true);
    setFuError(null);
    try {
      const r = await fetch('/api/aku/followup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topicTitle: topic.title,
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

  if (!topic || !question) {
    // Shouldn't happen — fallback to results.
    return (
      <div className="rounded-2xl bg-white/80 dark:bg-neutral-900/70 border border-neutral-200 dark:border-neutral-800 p-6">
        <p className="text-sm text-neutral-600 dark:text-neutral-300 mb-4">
          Pertanyaannya udah selesai. Yuk lihat hasilnya.
        </p>
        <button
          onClick={onFinish}
          className="press-scale rounded-xl bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 px-5 py-2.5 text-sm font-semibold"
        >
          Lihat aku.md →
        </button>
      </div>
    );
  }

  const progressPct = globalTotal === 0 ? 0 : ((globalIndex + 1) / globalTotal) * 100;
  const isLast = globalIndex + 1 >= globalTotal;

  return (
    <div>
      {/* Progress + meta */}
      <div className="mb-6 rounded-2xl bg-white/80 dark:bg-neutral-900/70 border border-neutral-200/70 dark:border-neutral-800 shadow-beautiful-sm p-4 sm:p-5">
        <div className="flex items-center justify-between mb-3">
          <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-400">
            Step 2 dari 3 · {globalIndex + 1} / {globalTotal}
          </p>
          <button
            onClick={onJumpToSelect}
            className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-50 transition-colors"
          >
            ← ubah pilihan
          </button>
        </div>

        {/* Topic pills — share `layoutId` with TopicCards in select phase. On
            phase swap, the cards literally compress into these pills. The
            active pill is filled (matches selected card style); the rest are
            outlined. */}
        <TopicPillStrip state={state} activeTopicId={topic.id} />

        <div className="mt-4 h-1 rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
          <div
            className="progress-fill h-full bg-neutral-900 dark:bg-neutral-100"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <div className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
          {topic.description}
        </div>
      </div>

      {/* The question + answer */}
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
            placeholder="Tulis jujur. Nggak harus rapi — yg penting bener-bener lo."
            rows={6}
            style={{ ['--answer-energy' as string]: answerEnergy }}
            className="glow-textarea w-full resize-y rounded-xl border bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 px-4 py-3 text-sm leading-relaxed placeholder:text-neutral-400 dark:placeholder:text-neutral-600"
          />
          <div className="mt-2 flex items-center justify-between gap-3 text-[10px] uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-600 min-h-[28px]">
            <span>⌘/Ctrl + Enter buat lanjut · Otomatis ke-save</span>
            {!followup && currentValue.trim().length >= 30 && (
              <button
                type="button"
                onClick={requestFollowup}
                disabled={fuLoading || fuCooldown > 0}
                className={[
                  'rounded-md border border-neutral-200 dark:border-neutral-700 px-2.5 py-1 normal-case tracking-normal text-[11px] font-medium text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-neutral-500 transition-colors disabled:opacity-50',
                  // Spring entrance + ambient breath if user keeps writing past 100 chars.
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

          {/* AI follow-up. Appears once requestFollowup() returns. */}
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

      {/* Nav */}
      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="press-scale rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 px-4 py-2.5 text-sm font-medium hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
        >
          ← Mundur
        </button>

        <div className="flex items-center gap-3">
          {!isLast && (
            <button
              onClick={() => {
                feedback.swoosh();
                onFinish();
              }}
              className="text-xs text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-50 transition-colors"
            >
              Skip ke akhir
            </button>
          )}
          <button
            onClick={onNext}
            className="press-scale rounded-xl bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 px-5 py-2.5 text-sm font-semibold"
          >
            {isLast ? 'Selesai →' : 'Lanjut →'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── RESULT PHASE ────────────────────────────────────────────────────────

function ResultPhase({
  state,
  userName,
  onEdit,
  onReset,
}: {
  state: AkuState;
  userName?: string;
  onEdit: () => void;
  onReset: () => void;
}) {
  const md = useMemo(() => generateMarkdown(state, userName), [state, userName]);
  const [copied, setCopied] = useState(false);
  const answered = answeredCount(state);
  const total = totalQuestions(state);
  const selectedTopics = selectedTopicsOrdered(state);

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
    a.download = 'aku.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className="mb-6 rounded-2xl bg-white/80 dark:bg-neutral-900/70 border border-neutral-200/70 dark:border-neutral-800 shadow-beautiful-sm p-5 sm:p-6">
        <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-400 mb-2">
          Step 3 dari 3 · Hasilnya
        </p>
        <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-50 mb-2">
          Ini aku.md lo.
        </h2>
        <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed mb-4">
          {answered} dari {total} jawaban terisi · {selectedTopics.length} topik. Copy/download dan
          paste ke AI manapun (Claude, ChatGPT, Gemini) di awal percakapan.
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
              feedback.tap();
              onReset();
            }}
            className="ml-auto text-xs text-neutral-500 dark:text-neutral-500 hover:text-red-600 dark:hover:text-red-400 transition-colors"
          >
            Reset semua
          </button>
        </div>
      </div>

      {/* Next-step callout — stitches the flow. After aku.md, the natural
          progression is agent.md (your AI team). Subtle, not sales-y. */}
      <div className="mb-6 rounded-2xl border border-dashed border-neutral-300/70 dark:border-neutral-700/70 bg-white/40 dark:bg-neutral-900/40 p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <span className="mt-1.5 mark-arc flex-shrink-0" aria-hidden>
            <i /><i /><i />
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-400 mb-1.5">
              Step 02 done · Step 03 next
            </p>
            <h3 className="text-base sm:text-lg font-semibold text-neutral-900 dark:text-neutral-50 mb-1.5">
              aku.md udah ada. Sekarang bangun tim-nya.
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed mb-4">
              Kalo aku.md adalah konteks lo, agent.md adalah tim AI yang ngerjain
              bareng lo. Manager + Spesialis. ~10 menit isi, AI yang nge-synthesize.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/agent"
                onClick={() => feedback.swoosh()}
                className="press-scale inline-flex items-center gap-2 rounded-xl bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 px-4 py-2.5 text-sm font-semibold"
              >
                Lanjut ke /agent <span aria-hidden>→</span>
              </a>
              <a
                href="/journey#step-3"
                onClick={() => feedback.tap()}
                className="text-xs text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-50 transition-colors underline-offset-4 hover:underline"
              >
                Atau lihat dulu apa itu agent.md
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

// ─── TOPIC PILL STRIP ────────────────────────────────────────────────────
// Horizontal strip of selected topics, ordered by their original category
// position. Each pill carries the same `layoutId` as the corresponding
// TopicCard in select phase → framer-motion morphs card → pill on phase swap.

function TopicPillStrip({
  state,
  activeTopicId,
}: {
  state: AkuState;
  activeTopicId: string;
}) {
  const ordered = selectedTopicsOrdered(state);
  if (ordered.length === 0) return null;

  return (
    <div className="-mx-1 flex flex-wrap gap-1.5">
      {ordered.map((t) => {
        const isActive = t.id === activeTopicId;
        return (
          <motion.div
            key={t.id}
            layoutId={`topic-pill-${t.id}`}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className={[
              'rounded-full border px-3 py-1 text-[11px] font-medium leading-none whitespace-nowrap',
              isActive
                ? 'bg-neutral-900 dark:bg-neutral-100 border-neutral-900 dark:border-neutral-100 text-white dark:text-neutral-900'
                : 'bg-white/60 dark:bg-neutral-900/60 border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400',
            ].join(' ')}
            // The pill renders only the title — description from the card
            // gracefully cross-fades out during the morph.
          >
            {t.title}
          </motion.div>
        );
      })}
    </div>
  );
}

// ─── HYDRATION SKELETON ──────────────────────────────────────────────────
// Calm placeholder shown for the ~50ms it takes localStorage to hydrate.
// Uses the signature mark-arc shape — same vocabulary as section dividers
// and the AI-thinking indicator → shape language consistency.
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
