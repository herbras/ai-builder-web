/**
 * @founderplus/auth — auth + product entitlement client for
 * academy.founderplus.id. Framework-agnostic; the only assumption is
 * that the runtime has global `fetch` (Node 18+, Workers, Deno, browsers).
 *
 * Cookie strategy: Founderplus issues session cookies without an explicit
 * Domain attribute, so they bind to whichever host the user's browser is
 * currently on. To call the API server-side from a different host, your
 * server forwards the user's Cookie header along; this package returns
 * any Set-Cookie strings it receives so your handler can re-emit them.
 */
export interface AuthClientConfig {
  /**
   * Base URL of the Founderplus API. Defaults to
   * `https://academy.founderplus.id/api/dev`.
   */
  apiBase?: string
  /**
   * Optional fetch override (testing, or a tracing wrapper). Defaults to
   * `globalThis.fetch`.
   */
  fetch?: typeof fetch
}

export interface Profile {
  uuid?: string
  name?: string
  email?: string
  avatar?: string
  [key: string]: unknown
}

export interface OwnedProduct {
  uuid: string
  slug: string
  title: string
  thumbnail?: string
  instructor?: string
  progress?: number
}

export interface FetchResult<T> {
  ok: boolean
  status: number
  data?: T
  setCookie: string[]
}

export interface LoginResult {
  ok: boolean
  status: number
  profile?: Profile
  setCookie: string[]
  error?: string
}

const DEFAULT_API_BASE = 'https://academy.founderplus.id/api/dev'

function readSetCookie(res: Response): string[] {
  const out: string[] = []
  // Modern: Headers#getSetCookie() (Node 19+, Bun, browsers).
  const anyHeaders = res.headers as unknown as { getSetCookie?: () => string[] }
  if (typeof anyHeaders.getSetCookie === 'function') {
    out.push(...anyHeaders.getSetCookie())
    return out
  }
  res.headers.forEach((v, k) => {
    if (k.toLowerCase() === 'set-cookie') out.push(v)
  })
  return out
}

/**
 * Rewrite an upstream Set-Cookie so a host OUTSIDE the cookie's domain can
 * re-emit it. Founderplus issues auth cookies with `Domain=.founderplus.id`;
 * a browser silently DROPS such a cookie when the response comes from a host
 * that isn't under that domain (e.g. sharing.sarbeh.com). Removing the Domain
 * attribute makes the cookie host-only for whichever host re-emits it — which
 * is exactly what we want. The cookie VALUE (the JWT) is unchanged, so the API
 * still decrypts/verifies it when we forward it back on the next request.
 */
export function rehostSetCookie(setCookie: string): string {
  return setCookie.replace(/;\s*Domain=[^;]*/gi, '')
}

/**
 * Merge an array of Set-Cookie strings into an existing Cookie header,
 * preferring the values from the new Set-Cookie. Useful when the API
 * issues a refresh and you want to re-call other endpoints in the same
 * request without re-fetching the session.
 */
export function mergeCookieHeader(setCookies: string[], existing: string): string {
  const map = new Map<string, string>()
  for (const part of existing.split(';').map((s) => s.trim()).filter(Boolean)) {
    const eq = part.indexOf('=')
    if (eq !== -1) map.set(part.slice(0, eq), part.slice(eq + 1))
  }
  for (const sc of setCookies) {
    const first = sc.split(';')[0] ?? ''
    const eq = first.indexOf('=')
    if (eq !== -1) map.set(first.slice(0, eq).trim(), first.slice(eq + 1).trim())
  }
  return Array.from(map.entries()).map(([k, v]) => `${k}=${v}`).join('; ')
}

/**
 * Create an auth client bound to a specific API base. All methods are
 * pure with respect to client state — they accept the user's cookie
 * string and return any new cookies the server emitted.
 */
export function createAuthClient(config: AuthClientConfig = {}) {
  const apiBase = (config.apiBase ?? DEFAULT_API_BASE).replace(/\/$/, '')
  const _fetch = config.fetch ?? globalThis.fetch

  async function call<T>(
    path: string,
    init: RequestInit = {},
    cookie?: string
  ): Promise<FetchResult<T>> {
    const headers = new Headers(init.headers)
    headers.set('Accept', 'application/json')
    headers.set('X-Requested-With', 'XMLHttpRequest')
    if (init.body && !headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json')
    }
    if (cookie) headers.set('Cookie', cookie)

    const res = await _fetch(`${apiBase}/${path}`, {
      ...init,
      headers,
      redirect: 'manual'
    })

    let data: T | undefined
    try {
      data = (await res.clone().json()) as T
    } catch {
      /* non-JSON or empty body — ignore */
    }
    return { ok: res.ok, status: res.status, data, setCookie: readSetCookie(res) }
  }

  // ── Session ────────────────────────────────────────────────────────

  /** Verify the session cookie. Returns the profile, or null if unauthenticated. */
  async function verifySession(cookie: string | undefined): Promise<Profile | null> {
    if (!cookie) return null
    const res = await call<{ status: string; payload: Profile }>(
      'auth/verify',
      { method: 'GET' },
      cookie
    )
    if (res.ok && res.data?.payload) return res.data.payload
    return null
  }

  /**
   * Refresh an expired session. Returns ok + any new Set-Cookie headers
   * that the caller should forward to the user's browser AND replay on
   * subsequent server-side API calls in this request.
   */
  async function refreshSession(cookie: string | undefined) {
    if (!cookie) return { ok: false, setCookie: [] as string[] }
    const res = await call('auth/refresh', { method: 'POST' }, cookie)
    return { ok: res.ok, setCookie: res.setCookie }
  }

  /** Log in with email + password. Returns the new session's Set-Cookie headers. */
  async function loginWithCredentials(
    email: string,
    password: string
  ): Promise<LoginResult> {
    const res = await call<{ status: string; payload: { profile: Profile } }>(
      'auth/login',
      {
        method: 'POST',
        body: JSON.stringify({
          username: email,
          password,
          login_type: 'email',
          auth_method: 'cookie'
        })
      }
    )
    return {
      ok: res.ok,
      status: res.status,
      profile: res.data?.payload?.profile,
      setCookie: res.setCookie,
      error: res.ok
        ? undefined
        : ((res.data as unknown as { message?: string })?.message ?? 'Login gagal')
    }
  }

  /** Invalidate the session server-side. Returns Set-Cookie headers (likely clearing). */
  async function logoutSession(cookie: string | undefined) {
    if (!cookie) return { setCookie: [] as string[] }
    const res = await call('auth/logout', { method: 'POST' }, cookie)
    return { setCookie: res.setCookie }
  }

  // ── Product entitlement ────────────────────────────────────────────

  /**
   * List products the user has purchased. Includes both custom products
   * and other product types served via Founderplus's products API.
   */
  async function getOwnedProducts(cookie: string | undefined): Promise<OwnedProduct[]> {
    if (!cookie) return []
    const res = await call<{ payload: OwnedProduct[] } | OwnedProduct[]>(
      'products/my-products',
      { method: 'GET' },
      cookie
    )
    if (!res.ok || !res.data) return []
    const payload =
      (res.data as { payload?: OwnedProduct[] }).payload ?? (res.data as OwnedProduct[])
    const list = Array.isArray(payload) ? payload : []
    // `products/my-products` returns CustomProductAccess rows, not products:
    // the product (uuid/slug/title/thumbnail) is nested under `custom_product`
    // and the row's own top-level `uuid` is the ACCESS id, not the product's.
    // Flatten so slug/title/uuid live at the top level — which is what callers
    // (hasProductAccess / hasAnyProductAccess) match on. Tolerate either key
    // casing and an already-flat shape so this stays correct if the API changes.
    return list.map((item) => {
      const row = item as Record<string, unknown>
      const nested = (row.custom_product ?? row.customProduct) as
        | Record<string, unknown>
        | undefined
      if (!nested) return item
      return {
        ...item,
        uuid: (nested.uuid as string) ?? item.uuid,
        slug: nested.slug as string,
        title: nested.title as string,
        thumbnail: nested.thumbnail as string | undefined
      }
    })
  }

  /** True if the user owns the given product slug. */
  function hasProductAccess(products: OwnedProduct[], slug: string): boolean {
    return products.some((p) => p.slug === slug)
  }

  /** True if the user owns ANY of the given product slugs. */
  function hasAnyProductAccess(products: OwnedProduct[], slugs: string[]): boolean {
    const set = new Set(slugs)
    return products.some((p) => set.has(p.slug))
  }

  return {
    apiBase,
    verifySession,
    refreshSession,
    loginWithCredentials,
    logoutSession,
    getOwnedProducts,
    hasProductAccess,
    hasAnyProductAccess
  }
}

export type AuthClient = ReturnType<typeof createAuthClient>

// ── Stand-alone helpers (no client needed) ───────────────────────────

/**
 * Convenience: returns a sensible "is staff" predicate by email domain.
 * Founderplus internal staff have @founderplus.id emails — useful for
 * waiving paywalls in middleware.
 */
export function isStaffEmail(email: string | undefined, domain = '@founderplus.id'): boolean {
  if (!email) return false
  return email.toLowerCase().trim().endsWith(domain)
}

/**
 * High-level gate result. Use this in framework middleware to express
 * the policy "logged-in users can see X, paying users can see X+Y".
 */
export type GateResult =
  | { kind: 'allow'; profile: Profile; refreshedCookies: string[] }
  | { kind: 'login'; refreshedCookies: string[] }
  | { kind: 'pay'; profile: Profile; refreshedCookies: string[] }

export interface GatePolicy {
  /** Slugs that grant access. Logged-in user must own at least one. */
  requireProductSlugs?: string[]
  /** Email domain suffix that bypasses product check. Default: `@founderplus.id`. */
  staffDomain?: string
  /** Skip the gate entirely (e.g., dev builds). Default: false. */
  bypass?: boolean
}

/**
 * Run the full login + product gate against the API. Auto-refreshes
 * expired sessions and returns any Set-Cookie strings the caller must
 * forward to the user's browser.
 */
export async function evaluateGate(
  client: AuthClient,
  cookie: string,
  policy: GatePolicy = {}
): Promise<GateResult> {
  const refreshedCookies: string[] = []
  if (policy.bypass) {
    return {
      kind: 'allow',
      profile: { name: 'Dev User', email: 'dev@localhost' },
      refreshedCookies
    }
  }

  let profile = await client.verifySession(cookie)
  if (!profile) {
    const r = await client.refreshSession(cookie)
    if (r.ok && r.setCookie.length > 0) {
      refreshedCookies.push(...r.setCookie)
      profile = await client.verifySession(mergeCookieHeader(r.setCookie, cookie))
    }
  }
  if (!profile) return { kind: 'login', refreshedCookies }

  const slugs = policy.requireProductSlugs ?? []
  if (slugs.length === 0) return { kind: 'allow', profile, refreshedCookies }

  if (isStaffEmail(profile.email, policy.staffDomain)) {
    return { kind: 'allow', profile, refreshedCookies }
  }

  const cookieForApi = refreshedCookies.length
    ? mergeCookieHeader(refreshedCookies, cookie)
    : cookie
  const products = await client.getOwnedProducts(cookieForApi)
  if (client.hasAnyProductAccess(products, slugs)) {
    return { kind: 'allow', profile, refreshedCookies }
  }
  return { kind: 'pay', profile, refreshedCookies }
}
