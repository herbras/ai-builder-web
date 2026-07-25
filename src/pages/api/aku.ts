import type { APIRoute } from 'astro';
import { verifySession } from '../../lib/auth';

// GET /api/aku  → returns { state } if a saved draft exists, else { state: null }
// POST /api/aku → body is the AkuState JSON; persisted under the user's email.
//
// Storage: Cloudflare KV namespace `AKU_KV` (declared in wrangler.jsonc).
// Falls back to no-op (returns 503-ish but with `state: null`) when KV is
// not bound — frontend uses localStorage in that case so the UX still works.

const KEY_PREFIX = 'aku:v1:';

interface CFEnv {
  AKU_KV?: KVNamespace;
}

function getEnv(locals: App.Locals): CFEnv | undefined {
  // @astrojs/cloudflare exposes bindings under locals.runtime.env. The shape
  // isn't in App.Locals by default — cast through unknown to read it.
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
    return Response.json({ state: null }, { status: 200 });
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

  // Cap body size — KV values can be larger but no need to store novels.
  const serialized = JSON.stringify(body);
  if (serialized.length > 256 * 1024) {
    return Response.json({ status: 'error', message: 'payload too large' }, { status: 413 });
  }

  const kv = getEnv(locals)?.AKU_KV;
  if (!kv) return Response.json({ status: 'ok', kv: 'unbound' });

  try {
    await kv.put(KEY_PREFIX + email, serialized, {
      // 1 year TTL — drafts that haven't been touched in a year aren't worth keeping.
      expirationTtl: 60 * 60 * 24 * 365,
    });
    return Response.json({ status: 'ok' });
  } catch {
    return Response.json({ status: 'error', message: 'kv write failed' }, { status: 500 });
  }
};
