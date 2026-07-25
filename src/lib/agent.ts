// Client-side state + persistence for the /agent flow.
//
// Same persistence pattern as /aku: localStorage every change, debounced
// remote sync to KV via /api/agent. Distinct STORAGE_KEY to avoid collision.

import {
  SECTIONS,
  REQUIRED_SECTION_IDS,
  OPTIONAL_SECTION_IDS,
  getTopic,
} from '../data/agent';
import type { AgentTopic, AgentSection } from '../data/agent';

export type AgentPhase = 'interview' | 'synthesizing' | 'result';

export interface AgentFollowup {
  q: string;
  a: string;
}

export interface AgentSynthesis {
  manager: string;
  spesialis1: string;
  spesialis2: string;
  workflow: string;
}

export interface AgentState {
  phase: AgentPhase;
  /** Optional sections the user has opted INTO (e.g., 'spesialis-2'). */
  enabledOptionalSections: string[];
  /** answers[topicId][questionIndex] = the user's answer */
  answers: Record<string, Record<number, string>>;
  followups: Record<string, Record<number, AgentFollowup | undefined>>;
  /** Cursor: which topic + question we're currently on. Topics from active sections only. */
  cursor: { topicIndex: number; questionIndex: number };
  /** AI-generated synthesis. Editable by user post-generation. */
  synthesis?: AgentSynthesis;
  updatedAt: number;
}

export const STORAGE_KEY = 'agent-state-v1';

export function emptyAgentState(): AgentState {
  return {
    phase: 'interview',
    enabledOptionalSections: [],
    answers: {},
    followups: {},
    cursor: { topicIndex: 0, questionIndex: 0 },
    updatedAt: Date.now(),
  };
}

function isValidAgentState(x: unknown): x is AgentState {
  if (!x || typeof x !== 'object') return false;
  const s = x as Record<string, unknown>;
  return (
    (s.phase === 'interview' || s.phase === 'synthesizing' || s.phase === 'result') &&
    Array.isArray(s.enabledOptionalSections) &&
    typeof s.answers === 'object' &&
    typeof s.followups === 'object' &&
    typeof s.cursor === 'object' &&
    typeof s.updatedAt === 'number'
  );
}

export function loadLocal(): AgentState {
  if (typeof window === 'undefined') return emptyAgentState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyAgentState();
    const parsed = JSON.parse(raw) as unknown;
    if (!isValidAgentState(parsed)) return emptyAgentState();
    return parsed;
  } catch {
    return emptyAgentState();
  }
}

export function saveLocal(state: AgentState): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* full or disabled — non-fatal */
  }
}

export async function syncRemote(state: AgentState): Promise<void> {
  try {
    await fetch('/api/agent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state),
    });
  } catch {
    /* offline / unbound */
  }
}

export async function loadRemote(): Promise<AgentState | null> {
  try {
    const r = await fetch('/api/agent', { method: 'GET' });
    if (!r.ok) return null;
    const data = (await r.json()) as { state?: AgentState };
    return data.state ?? null;
  } catch {
    return null;
  }
}

export function pickFresher(a: AgentState, b: AgentState | null): AgentState {
  if (!b) return a;
  return a.updatedAt >= b.updatedAt ? a : b;
}

// ─── Active sections / cursor helpers ─────────────────────────────────────

export function activeSections(state: AgentState): AgentSection[] {
  const enabled = new Set([...REQUIRED_SECTION_IDS, ...state.enabledOptionalSections]);
  return SECTIONS.filter((s) => enabled.has(s.id));
}

/** Flat list of topics from all currently-active sections, in order. */
export function activeTopics(state: AgentState): AgentTopic[] {
  return activeSections(state).flatMap((s) => s.topics);
}

export function totalQuestions(state: AgentState): number {
  return activeTopics(state).reduce((n, t) => n + t.questions.length, 0);
}

export function answeredCount(state: AgentState): number {
  let n = 0;
  for (const t of activeTopics(state)) {
    const a = state.answers[t.id] ?? {};
    for (let i = 0; i < t.questions.length; i++) {
      if ((a[i] ?? '').trim()) n++;
    }
  }
  return n;
}

export function cursorContext(state: AgentState): {
  topic: AgentTopic | undefined;
  question: string | undefined;
  globalIndex: number;
  globalTotal: number;
  /** The section the current topic belongs to. Useful for section dividers. */
  section: AgentSection | undefined;
  /** Whether this is the FIRST topic in its section (show divider). */
  isFirstTopicInSection: boolean;
} {
  const sections = activeSections(state);
  const topics = activeTopics(state);
  const topic = topics[state.cursor.topicIndex];
  const question = topic?.questions[state.cursor.questionIndex];

  let globalIndex = 0;
  for (let t = 0; t < state.cursor.topicIndex; t++) {
    globalIndex += topics[t]?.questions.length ?? 0;
  }
  globalIndex += state.cursor.questionIndex;

  const section = sections.find((s) => s.topics.some((t) => t.id === topic?.id));
  const sectionTopics = section?.topics ?? [];
  const isFirstTopicInSection =
    !!topic && sectionTopics.length > 0 && sectionTopics[0]?.id === topic.id && state.cursor.questionIndex === 0;

  return {
    topic,
    question,
    globalIndex,
    globalTotal: totalQuestions(state),
    section,
    isFirstTopicInSection,
  };
}

export function advanceCursor(
  state: AgentState,
): { topicIndex: number; questionIndex: number } | null {
  const topics = activeTopics(state);
  const { topicIndex, questionIndex } = state.cursor;
  const topic = topics[topicIndex];
  if (!topic) return null;
  if (questionIndex + 1 < topic.questions.length) {
    return { topicIndex, questionIndex: questionIndex + 1 };
  }
  if (topicIndex + 1 < topics.length) {
    return { topicIndex: topicIndex + 1, questionIndex: 0 };
  }
  return null;
}

export function rewindCursor(
  state: AgentState,
): { topicIndex: number; questionIndex: number } | null {
  const topics = activeTopics(state);
  const { topicIndex, questionIndex } = state.cursor;
  if (questionIndex > 0) {
    return { topicIndex, questionIndex: questionIndex - 1 };
  }
  if (topicIndex > 0) {
    const prev = topics[topicIndex - 1];
    return { topicIndex: topicIndex - 1, questionIndex: (prev?.questions.length ?? 1) - 1 };
  }
  return null;
}

// ─── Markdown generation ──────────────────────────────────────────────────

export function generateAgentMarkdown(state: AgentState): string {
  const lines: string[] = [];
  const today = new Date().toISOString().slice(0, 10);

  lines.push('---');
  lines.push(`generated: ${today}`);
  lines.push('type: agent.md');
  lines.push('source: /agent flow @ sharing.sarbeh.com');
  lines.push('---');
  lines.push('');
  lines.push('# Tim AI Saya');
  lines.push('');
  lines.push(
    '> Konteks tim AI yang gue desain. Paste ke ChatGPT/Claude/Anthropic Managed Agents pas mau spawn agent — atau share ke partner sebagai planning doc.',
  );
  lines.push('');

  // Synthesis surfaces FIRST — punchier for sharing, AI-consumption-friendly.
  if (state.synthesis) {
    lines.push('## TL;DR (synthesis)');
    lines.push('');
    if (state.synthesis.manager.trim()) {
      lines.push('### Manager Agent');
      lines.push(state.synthesis.manager.trim());
      lines.push('');
    }
    if (state.synthesis.spesialis1.trim()) {
      lines.push('### Spesialis Agent #1');
      lines.push(state.synthesis.spesialis1.trim());
      lines.push('');
    }
    if (state.synthesis.spesialis2.trim()) {
      lines.push('### Spesialis Agent #2');
      lines.push(state.synthesis.spesialis2.trim());
      lines.push('');
    }
    if (state.synthesis.workflow.trim()) {
      lines.push('### Workflow');
      lines.push(state.synthesis.workflow.trim());
      lines.push('');
    }
  }

  // Detailed Q&A — the source material behind the synthesis.
  lines.push('## Detail');
  lines.push('');

  for (const section of activeSections(state)) {
    const hasContent = section.topics.some((t) => {
      const a = state.answers[t.id] ?? {};
      return t.questions.some((_, i) => (a[i] ?? '').trim());
    });
    if (!hasContent) continue;

    lines.push(`### ${section.title}`);
    lines.push(`*${section.subtitle}*`);
    lines.push('');

    for (const topic of section.topics) {
      const answers = state.answers[topic.id] ?? {};
      const followups = state.followups[topic.id] ?? {};
      const hasAny = topic.questions.some(
        (_, i) => (answers[i] ?? '').trim() || (followups[i]?.a ?? '').trim(),
      );
      if (!hasAny) continue;

      lines.push(`#### ${topic.title}`);
      topic.questions.forEach((q, i) => {
        const a = (answers[i] ?? '').trim();
        if (!a) return;
        lines.push('');
        lines.push(`**${q}**`);
        lines.push('');
        a.split('\n').forEach((l) => lines.push(l));

        const fu = followups[i];
        if (fu?.q.trim() && fu.a.trim()) {
          lines.push('');
          lines.push(`*${fu.q.trim()}*`);
          lines.push('');
          fu.a.trim().split('\n').forEach((l) => lines.push(l));
        }
      });
      lines.push('');
    }
  }

  return lines.join('\n').trim() + '\n';
}

// ─── Synthesis input builder ──────────────────────────────────────────────
// Pulls the user's raw answers into a compact text the AI synthesizer can
// turn into 4 paragraphs. Skips empty stuff so we don't waste tokens.

export function buildSynthesisInput(state: AgentState): {
  manager: string;
  spesialis1: string;
  spesialis2: string | null;
  workflow: string;
} {
  function dump(sectionId: string): string {
    const section = SECTIONS.find((s) => s.id === sectionId);
    if (!section) return '';
    const blocks: string[] = [];
    for (const topic of section.topics) {
      const answers = state.answers[topic.id] ?? {};
      const followups = state.followups[topic.id] ?? {};
      topic.questions.forEach((q, i) => {
        const a = (answers[i] ?? '').trim();
        if (!a) return;
        blocks.push(`[${topic.title}] Q: ${q}\nA: ${a}`);
        const fu = followups[i];
        if (fu?.q.trim() && fu.a.trim()) {
          blocks.push(`(follow-up) ${fu.q.trim()}\nA: ${fu.a.trim()}`);
        }
      });
    }
    return blocks.join('\n\n');
  }

  return {
    manager: dump('manager'),
    spesialis1: dump('spesialis-1'),
    spesialis2: state.enabledOptionalSections.includes('spesialis-2')
      ? dump('spesialis-2')
      : null,
    // Workflow synthesis combines Jadwal + Workflow Antar Tim sections.
    workflow: [dump('jadwal'), dump('workflow')].filter(Boolean).join('\n\n---\n\n'),
  };
}

export { getTopic, OPTIONAL_SECTION_IDS, SECTIONS };
