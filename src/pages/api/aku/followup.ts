import type { APIRoute } from 'astro';
import { verifySession } from '../../../lib/auth';

// POST /api/aku/followup
// Body: { topicTitle: string, question: string, answer: string }
// Returns: { question: string }  — one sharp Indonesian follow-up question
//
// Powered by Cloudflare Workers AI (binding `AI`, declared in wrangler.jsonc).
//
// Model choice — `@cf/zai-org/glm-4.7-flash` (Feb 2026):
//   - Multilingual, optimized for instruction-following across 100+ languages.
//   - "Flash" tier = low latency, important for the interview UX.
//   - ~5× cheaper output neurons than llama-3.3-70b → ~2,200 free calls/day
//     vs ~400 on llama-3.3 (10k neurons/day free quota, ~120 tok output here).
// Swap candidates if quality drifts:
//   - `@cf/google/gemma-4-26b-a4b-it`           — even cheaper, MoE w/ thinking
//   - `@cf/qwen/qwen3-30b-a3b-fp8`              — strong multilingual reasoning
//   - `@cf/moonshotai/kimi-k2.5`                — frontier-grade, 9× pricier
const MODEL = '@cf/zai-org/glm-4.7-flash';

const SYSTEM_PROMPT = `Lo adalah interviewer yg lagi bantu user nyusun "aku.md" — file konteks pribadi buat AI.

Tugas lo: kasih SATU pertanyaan follow-up yg tajam, bukan generic.

Aturan keras:
- Bahasa Indonesia casual, pake "lo" (bukan "kamu" atau "Anda").
- KELUARIN CUMA 1 PERTANYAAN. Tanpa intro, tanpa pembuka, tanpa "menurut lo" yg jualan diri.
- Maksimum 25 kata.
- Pertanyaan harus nge-zoom ke detail spesifik dari jawaban user — bukan rephrase.
- Cari kontradiksi, omission, atau bagian yg user samar-in. Itu yg paling worth digali.
- Hindari jargon therapy ("gimana rasanya?", "apa yg lo butuhin?"). Tanya hal konkret.
- Jangan validating ("bagus banget jawaban lo!"). Langsung tanya.
- Jangan multiple-choice. Jangan numbered list. Plain pertanyaan aja.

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
    // Workers AI binding only exists when running on Cloudflare (deploy or
    // `wrangler dev`). `astro dev` won't have it — return a helpful message
    // so the frontend can surface it.
    return Response.json(
      { status: 'error', message: 'AI binding unavailable in this environment' },
      { status: 503 },
    );
  }

  const userPrompt = [
    `Topik: ${topicTitle}`,
    `Pertanyaan asli: ${question}`,
    `Jawaban user: ${answer}`,
    '',
    'Kasih 1 follow-up yg nge-deep ke jawaban di atas. Cuma teks pertanyaan-nya.',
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

    // Strip common LLM prefixes (the system prompt asks for plain text but
    // models sometimes wrap with "Pertanyaan:" or quotes).
    text = text
      .trim()
      .replace(/^["'`]|["'`]$/g, '')
      .replace(/^(pertanyaan|follow.?up|q):\s*/i, '')
      .trim();

    if (!text) {
      return Response.json(
        { status: 'error', message: 'empty model output' },
        { status: 502 },
      );
    }

    return Response.json({ question: text });
  } catch (e) {
    return Response.json(
      { status: 'error', message: 'AI call failed' },
      { status: 502 },
    );
  }
};
