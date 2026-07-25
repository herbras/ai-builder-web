import type { APIRoute } from 'astro';
import { verifySession } from '../../../lib/auth';

// POST /api/agent/followup  → one sharp Indonesian follow-up, professional context.
// Body: { topicTitle, question, answer }  Returns: { question }

const MODEL = '@cf/zai-org/glm-4.7-flash';

const SYSTEM_PROMPT = `Lo adalah interviewer yg lagi bantu user nyusun "agent.md" — file yang ngedefinisiin tim AI yg mereka mau hire (Manager + Spesialis).

Tugas lo: kasih SATU pertanyaan follow-up yg tajam buat ngebongkar gap di jawaban user.

Aturan keras:
- Bahasa Indonesia casual, pake "lo" (bukan "kamu" atau "Anda").
- KELUARIN CUMA 1 PERTANYAAN. Tanpa intro, tanpa pembuka.
- Maksimum 25 kata.
- Cari hal-hal ini di jawaban user, prioritas dari atas:
  1. Skill/role yg masih generic ("good communication" → minta contoh konkret)
  2. Edge case yg belum di-cover (apa yg terjadi pas X?)
  3. Boundary samar — kapan tepatnya eskalasi, bukan "kalau penting"
  4. Tools tanpa konteks (kenapa pilih itu, bukan alternatif?)
  5. Workflow tanpa trigger jelas (kapan tepatnya handoff terjadi?)
- Hindari therapy-speak ("gimana rasanya?"). Tanya hal operasional.
- Jangan validating ("good answer!"). Langsung tanya.
- Jangan multiple-choice atau numbered list.

Format output: cuma teks pertanyaan-nya, ngga pake quote, ngga pake markdown.`;

interface CFEnv {
  AI?: {
    run: (
      model: string,
      input: { messages: Array<{ role: string; content: string }>; max_tokens?: number },
    ) => Promise<{ response?: string } | string>;
  };
}

function getEnv(locals: App.Locals): CFEnv | undefined {
  const runtime = (locals as unknown as { runtime?: { env?: CFEnv } }).runtime;
  return runtime?.env;
}

interface Body {
  topicTitle?: string;
  question?: string;
  answer?: string;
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

  const topicTitle = (body.topicTitle ?? '').trim().slice(0, 200);
  const question = (body.question ?? '').trim().slice(0, 500);
  const answer = (body.answer ?? '').trim().slice(0, 4000);

  if (!topicTitle || !question || !answer) {
    return Response.json({ status: 'error', message: 'missing fields' }, { status: 400 });
  }
  if (answer.length < 20) {
    return Response.json(
      { status: 'error', message: 'jawaban terlalu pendek' },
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
    `Section: ${topicTitle}`,
    `Pertanyaan asli: ${question}`,
    `Jawaban user: ${answer}`,
    '',
    'Kasih 1 follow-up yg ngebongkar gap di jawaban di atas. Cuma teks pertanyaan-nya.',
  ].join('\n');

  try {
    const out = await ai.run(MODEL, {
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userPrompt },
      ],
      max_tokens: 120,
    });

    let text = '';
    if (typeof out === 'string') text = out;
    else if (out && typeof out === 'object' && 'response' in out) text = String(out.response ?? '');

    text = text
      .trim()
      .replace(/^["'`]|["'`]$/g, '')
      .replace(/^(pertanyaan|follow.?up|q):\s*/i, '')
      .trim();

    if (!text) {
      return Response.json({ status: 'error', message: 'empty model output' }, { status: 502 });
    }
    return Response.json({ question: text });
  } catch {
    return Response.json({ status: 'error', message: 'AI call failed' }, { status: 502 });
  }
};
