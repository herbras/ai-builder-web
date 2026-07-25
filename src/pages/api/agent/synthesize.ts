import type { APIRoute } from 'astro';
import { verifySession } from '../../../lib/auth';

// POST /api/agent/synthesize
// Body: { manager: string, spesialis1: string, spesialis2: string|null, workflow: string }
//       (each is a dump of "Q: ...\nA: ..." blocks for that section)
// Returns: { manager: string, spesialis1: string, spesialis2: string, workflow: string }
//          — narrative paragraphs ready to paste.
//
// One AI call returns all four. Asks the model for JSON output.

const MODEL = '@cf/zai-org/glm-4.7-flash';

const SYSTEM_PROMPT = `Lo adalah editor yang ngerangkum interview hasil agent design jadi paragraf naratif yang siap di-share.

Output: JSON valid dengan EXACT shape {"manager": string, "spesialis1": string, "spesialis2": string, "workflow": string}.

Aturan untuk tiap field:
- "manager", "spesialis1", "spesialis2": 1 paragraf naratif, 60-100 kata, bahasa Indonesia casual ("gue", "lo"), gabungin Role + Skill + Tools + Persona + Boundaries jadi cerita yg ngalir. Format kalimat templatenya (boleh disesuaikan biar natural):
   "Manager Agent gue bertugas [role]. Dia jago di [3 skill ringkas, satu kalimat]. Pake tools [tools singkat]. Karakternya [persona ringkas]. Dia nggak pernah [boundary] — kalau ketemu kasus itu, dia eskalasi ke gue."
- "workflow": 1 KALIMAT aja (max 30 kata), bentuk:
   "Begitu ada [trigger], Manager [aksi], lalu delegate ke Spesialis [siapa] yang [aksi], lalu [output] direview oleh [siapa] sebelum [aksi final]."

Kalau salah satu section data-nya kosong/tidak ada (e.g. spesialis2 kosong), isi field-nya dengan string kosong "".

KELUARIN CUMA JSON. Jangan markdown, jangan code fence, jangan komentar.`;

interface CFEnv {
  AI?: {
    run: (
      model: string,
      input: {
        messages: Array<{ role: string; content: string }>;
        max_tokens?: number;
        response_format?: { type: string; json_schema?: unknown };
      },
    ) => Promise<{ response?: string } | string>;
  };
}

function getEnv(locals: App.Locals): CFEnv | undefined {
  const runtime = (locals as unknown as { runtime?: { env?: CFEnv } }).runtime;
  return runtime?.env;
}

interface Body {
  manager?: string;
  spesialis1?: string;
  spesialis2?: string | null;
  workflow?: string;
}

interface Synthesis {
  manager: string;
  spesialis1: string;
  spesialis2: string;
  workflow: string;
}

function tryParseJson(raw: string): Synthesis | null {
  // Strip code fences if the model added them despite instructions.
  const cleaned = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/, '')
    .trim();
  try {
    const parsed = JSON.parse(cleaned) as Partial<Synthesis>;
    return {
      manager: String(parsed.manager ?? '').trim(),
      spesialis1: String(parsed.spesialis1 ?? '').trim(),
      spesialis2: String(parsed.spesialis2 ?? '').trim(),
      workflow: String(parsed.workflow ?? '').trim(),
    };
  } catch {
    return null;
  }
}

export const POST: APIRoute = async ({ request, locals }) => {
  const cookie = request.headers.get('Cookie') ?? undefined;
  const profile = await verifySession(cookie);
  if (!profile?.email) {
    return Response.json({ status: 'error', message: 'unauthorized' }, { status: 401 });
  }

  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return Response.json({ status: 'error', message: 'invalid json' }, { status: 400 });
  }

  const manager = (body.manager ?? '').slice(0, 8000);
  const spesialis1 = (body.spesialis1 ?? '').slice(0, 8000);
  const spesialis2 = (body.spesialis2 ?? '')?.slice(0, 8000) ?? '';
  const workflow = (body.workflow ?? '').slice(0, 8000);

  if (!manager.trim() && !spesialis1.trim()) {
    return Response.json(
      { status: 'error', message: 'isi minimal Manager + Spesialis #1 dulu' },
      { status: 400 },
    );
  }

  const ai = getEnv(locals)?.AI;
  if (!ai) {
    return Response.json(
      { status: 'error', message: 'AI binding unavailable in this environment' },
      { status: 503 },
    );
  }

  const userPrompt = [
    '=== MANAGER AGENT ===',
    manager || '(kosong)',
    '',
    '=== SPESIALIS AGENT #1 ===',
    spesialis1 || '(kosong)',
    '',
    '=== SPESIALIS AGENT #2 ===',
    spesialis2 || '(skip — user nggak isi spesialis #2)',
    '',
    '=== JADWAL + WORKFLOW ANTAR TIM ===',
    workflow || '(kosong)',
    '',
    'Rangkum jadi JSON dengan shape {"manager","spesialis1","spesialis2","workflow"}.',
  ].join('\n');

  try {
    const out = await ai.run(MODEL, {
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userPrompt },
      ],
      max_tokens: 1200,
    });

    let text = '';
    if (typeof out === 'string') text = out;
    else if (out && typeof out === 'object' && 'response' in out) text = String(out.response ?? '');

    const synthesis = tryParseJson(text);
    if (!synthesis) {
      return Response.json(
        { status: 'error', message: 'AI mengembalikan format yang nggak valid' },
        { status: 502 },
      );
    }
    return Response.json(synthesis);
  } catch {
    return Response.json({ status: 'error', message: 'AI call failed' }, { status: 502 });
  }
};
