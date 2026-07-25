// Auth wrapper — thin shim over `./founderplus-auth` (vendored copy of
// the @founderplus/auth package). Keeps the legacy function-style API
// so middleware.ts and pages don't need to change.
//
// The package itself is the source of truth for behaviour; this file
// just configures the client + re-exports the app-specific constants.

import {
  createAuthClient,
  rehostSetCookie as rehostSetCookieImpl,
  type Profile as PackageProfile,
  type OwnedProduct as PackageOwnedProduct
} from './founderplus-auth';

const API_BASE =
  (import.meta.env.PUBLIC_API_BASE_URL as string | undefined)
  ?? 'https://academy.founderplus.id/api/dev';

const auth = createAuthClient({ apiBase: API_BASE });

// ── App-specific product constants ────────────────────────────────────
// The "Pengenalan Agentic AI" product is now a custom product (`one_time`)
// at `/products/<slug>`, not a course at `/courses/<slug>`. Access check
// uses `products/my-products` instead of `profile/courses/enrollment`.
export const PRODUCT_SLUG_PENGENALAN_AGENTIC_AI = 'pengenalan-agentic-ai-84294e00';
export const PRODUCT_UUID_PENGENALAN_AGENTIC_AI = '84294e00-1c1f-4667-b267-7e2d0856d09b';

// Membership products (Founderplus, created via fp cli). Owning ANY of these
// grants access to all gated classes — same as owning the flagship.
export const MEMBERSHIP_SLUGS = [
  'membership-bulanan-ai-builder-e5ac1df1',
  'membership-tahunan-ai-builder-f2c5dfde',
  'membership-lifetime-ai-builder-dd955e4e',
];

/** Any of these slugs unlocks the gated classes (flagship purchase OR a membership). */
export const COURSE_ACCESS_SLUGS = [PRODUCT_SLUG_PENGENALAN_AGENTIC_AI, ...MEMBERSHIP_SLUGS];

// Backward compat aliases — kept so existing callers don't break during transition.
export const COURSE_UUID_PENGENALAN_AGENTIC_AI = PRODUCT_UUID_PENGENALAN_AGENTIC_AI;

// ── Re-export package types under their existing names ────────────────
export type Profile = PackageProfile;
export type OwnedProduct = PackageOwnedProduct;
/** @deprecated Use OwnedProduct */
export type EnrolledCourse = PackageOwnedProduct;

// ── Function-style facade so middleware.ts keeps working ──────────────

/**
 * Strip `Domain=.founderplus.id` from an upstream Set-Cookie so this host
 * (sharing.sarbeh.com) can re-emit it without the browser dropping it.
 * MUST wrap every `Set-Cookie` we forward from the Founderplus API.
 */
export const rehostSetCookie = rehostSetCookieImpl;

export const verifySession = auth.verifySession;
export const refreshSession = auth.refreshSession;
export const getOwnedProducts = auth.getOwnedProducts;
export const loginWithCredentials = auth.loginWithCredentials;
export const logoutSession = auth.logoutSession;

/** Match by slug (preferred) — slugs are stable across UUID changes. */
export const hasProductAccess = auth.hasProductAccess;
/** True if the user owns ANY of the given slugs (e.g. flagship OR a membership). */
export const hasAnyProductAccess = auth.hasAnyProductAccess;

/** @deprecated Kept for callers in transition. Falls back to `getOwnedProducts`. */
export const getEnrolledCourses = auth.getOwnedProducts;
/** @deprecated Use `hasProductAccess` with slug instead of UUID. */
export function hasCourseAccess(products: OwnedProduct[], uuidOrSlug: string): boolean {
  return products.some((p) => p.uuid === uuidOrSlug || p.slug === uuidOrSlug);
}
