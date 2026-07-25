import type { APIRoute } from 'astro';
import { verifySession } from '../../lib/auth';

// /api/me always reflects the real session (no DEV bypass) so that /logout
// produces a visible state change. Middleware DEV bypass still applies to
// protected routes so devs can test UI without academy auth.
export const GET: APIRoute = async ({ request }) => {
  const cookie = request.headers.get('Cookie') ?? '';
  const profile = await verifySession(cookie);
  return Response.json(
    { user: profile ?? null },
    {
      headers: { 'Cache-Control': 'private, no-store' },
    },
  );
};
