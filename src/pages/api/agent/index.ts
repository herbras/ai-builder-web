import type { APIRoute } from 'astro';
import { verifySession } from '../../../lib/auth';

// GET /api/agent  → returns { state } if a saved draft exists, else null
// POST /api/agent → body is the AgentState JSON; persisted under user email.
//
// Mirrors /api/aku — different KV key prefix to avoid collision.

const KEY_PREFIX = 'agent:v1:';

interface CFEnv {
  AKU_KV?: KVNamespace;
}

function getEnv(locals: App.Locals): CFEnv | undefined {
  const runtime = (locals as unknown as { runtime?: { env?: CFEnv } }).runtime;
  return runtime?.env;
}

async function getEmail(request: Request): Promise<string | null> {
  const cookie = request.headers.get('Cookie') ?? undefined;
  const profile = await verifySession(cookie);
  const email = (profile?.email as string | undefined)?.toLowerCase().trim();
  return email && email.length > 0 ? email : null;
}

export const GET: APIRoute = async ({ request, locals }) => {
  const email = await getEmail(request);
  if (!email) return Response.json({ status: 'error', message: 'unauthorized' }, { status: 401 });

  const kv = getEnv(locals)?.AKU_KV;
  if (!kv) return Response.json({ state: null, kv: 'unbound' });

  try {
    const raw = await kv.get(KEY_PREFIX + email);
    return Response.json({ state: raw ? JSON.parse(raw) : null });
  } catch {
    return Response.json({ state: null });
  }
};

export const POST: APIRoute = async ({ request, locals }) => {
  const email = await getEmail(request);
  if (!email) return Response.json({ status: 'error', message: 'unauthorized' }, { status: 401 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ status: 'error', message: 'invalid json' }, { status: 400 });
  }

  const serialized = JSON.stringify(body);
  if (serialized.length > 256 * 1024) {
    return Response.json({ status: 'error', message: 'payload too large' }, { status: 413 });
  }

  const kv = getEnv(locals)?.AKU_KV;
  if (!kv) return Response.json({ status: 'ok', kv: 'unbound' });

  try {
    await kv.put(KEY_PREFIX + email, serialized, {
      expirationTtl: 60 * 60 * 24 * 365,
    });
    return Response.json({ status: 'ok' });
  } catch {
    return Response.json({ status: 'error', message: 'kv write failed' }, { status: 500 });
  }
};
