import { defineMiddleware, sequence } from 'astro:middleware';
import {
  verifySession,
  refreshSession,
  getOwnedProducts,
  hasAnyProductAccess,
  rehostSetCookie,
  COURSE_ACCESS_SLUGS,
  type Profile,
} from './lib/auth';

/**
 * Astro 5 middleware — a single access gate.
 *
 * Every protected route requires a valid session AND either:
 *   • a product/membership purchase, OR
 *   • being the site owner (OWNER_EMAILS).
 *
 * There is NO "logged-in but free" tier — buyers or owner only. A logged-in
 * non-buyer is sent to /buy; an anonymous visitor is sent to /login.
 *
 * Path matching uses a simple prefix array + a `matches()` helper — the
 * idiomatic Astro pattern ("this prefix and everything under it").
 */

// ─── Path config ─────────────────────────────────────────────────────────

/** Every protected route — buyers or owner only. */
const PROTECTED = [
  '/dashboard', '/profile', '/week', '/aku', '/agent', '/artikel', '/skills', '/setup',
  '/sesi', '/playbook', '/mentoring',
  // /kabar = arsip terjemahan Ben's Bites. Bukan materi kursus, tapi digerbang
  // dengan alasan lebih keras: isinya karya berhak cipta orang lain yang
  // diterjemahkan penuh, jadi tidak boleh bisa diakses anonim. Halamannya juga
  // dipasangi noindex, karena gerbang login saja tidak mencegah perayap yang
  // dapat URL-nya dari tempat lain mencatat keberadaannya.
  '/kabar',
];

/** Only these emails bypass the purchase check (site owner). */
const OWNER_EMAILS = ['huda@founderplus.id', 'siplus.fp@gmail.com'];

/** Dev / preview environments skip auth entirely. */
const DEV_BYPASS = import.meta.env.DEV
  || import.meta.env.PUBLIC_AUTH_DEV_BYPASS === 'true';

// ─── Helpers ─────────────────────────────────────────────────────────────

/** True if pathname is the prefix exactly, or a descendant of it. */
function matches(pathname: string, prefixes: readonly string[]): boolean {
  return prefixes.some((p) => pathname === p || pathname.startsWith(p + '/'));
}

function isOwner(profile: Profile | null | undefined): boolean {
  const email = (profile?.email as string | undefined)?.toLowerCase().trim();
  return !!email && OWNER_EMAILS.includes(email);
}

function mergeCookieHeader(setCookies: string[], existing: string): string {
  const map = new Map<string, string>();
  for (const part of existing.split(';').map((s) => s.trim()).filter(Boolean)) {
    const eq = part.indexOf('=');
    if (eq !== -1) map.set(part.slice(0, eq), part.slice(eq + 1));
  }
  for (const sc of setCookies) {
    const first = sc.split(';')[0];
    const eq = first.indexOf('=');
    if (eq !== -1) map.set(first.slice(0, eq).trim(), first.slice(eq + 1).trim());
  }
  return Array.from(map.entries()).map(([k, v]) => `${k}=${v}`).join('; ');
}

// ─── Middleware: requireAccess ───────────────────────────────────────────

const requireAccess = defineMiddleware(async (context, next) => {
  const { pathname } = new URL(context.request.url);
  if (!matches(pathname, PROTECTED)) return next();

  if (DEV_BYPASS) {
    context.locals.user = { name: 'Dev User', email: 'dev@localhost' };
    return next();
  }

  const incomingCookie = context.request.headers.get('Cookie') ?? '';

  // 1) Must be logged in (auto-refresh an expired session once).
  let profile: Profile | null = await verifySession(incomingCookie);
  const refreshedSetCookie: string[] = [];
  if (!profile) {
    const r = await refreshSession(incomingCookie);
    if (r.ok && r.setCookie.length) {
      refreshedSetCookie.push(...r.setCookie);
      profile = await verifySession(mergeCookieHeader(r.setCookie, incomingCookie));
    }
  }
  if (!profile) {
    return context.redirect(`/login?next=${encodeURIComponent(pathname)}`);
  }
  context.locals.user = profile;

  // 2) Owner bypasses the purchase check; everyone else must own a product.
  if (!isOwner(profile)) {
    const cookieForApi = refreshedSetCookie.length
      ? mergeCookieHeader(refreshedSetCookie, incomingCookie)
      : incomingCookie;
    const products = await getOwnedProducts(cookieForApi);
    // Flagship purchase OR any membership tier unlocks everything.
    if (!hasAnyProductAccess(products, COURSE_ACCESS_SLUGS)) {
      const redirect = context.redirect('/buy');
      for (const c of refreshedSetCookie) redirect.headers.append('Set-Cookie', rehostSetCookie(c));
      return redirect;
    }
  }

  const response = await next();
  for (const c of refreshedSetCookie) response.headers.append('Set-Cookie', rehostSetCookie(c));
  return response;
});

// ─── Compose ─────────────────────────────────────────────────────────────

export const onRequest = sequence(requireAccess);
