import type { APIRoute } from 'astro';
import { logoutSession } from '../lib/auth';

const EXPIRED = (name: string, opts = '') =>
  `${name}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; Max-Age=0${opts ? '; ' + opts : ''}`;

export const POST: APIRoute = async ({ request }) => {
  const cookie = request.headers.get('Cookie') ?? '';

  let upstream: { setCookie: string[] } = { setCookie: [] };
  try { upstream = await logoutSession(cookie); } catch { /* best effort */ }

  const headers = new Headers({ Location: '/' });
  for (const c of upstream.setCookie) headers.append('Set-Cookie', c);

  // Best-effort: expire common Founderplus auth cookies on this domain too,
  // both with and without `Domain=.founderplus.id` so it works in any deploy.
  for (const name of ['access_token', 'refresh_token', 'XSRF-TOKEN', 'session', 'sessionid']) {
    headers.append('Set-Cookie', EXPIRED(name));
    headers.append('Set-Cookie', EXPIRED(name, 'Domain=.founderplus.id'));
  }

  return new Response(null, { status: 302, headers });
};

export const GET = POST;
