import type { APIRoute } from 'astro'

export const prerender = false

// Clean WhatsApp community invite (no UTM — WhatsApp ignores them anyway).
const WHATSAPP_INVITE = 'https://chat.whatsapp.com/CuNhbfjHN0wKstolBz9Hxt'

/**
 * /join — trackable redirect to the WhatsApp community.
 * Share /join?utm_source=instagram (or ?src=bio) on each channel; this records
 * where the click came from, THEN 302s to the clean WhatsApp invite. So we can
 * see "darimana orang masuk grup" even though WhatsApp can't read UTMs.
 */
export const GET: APIRoute = async ({ url, request, locals }) => {
  const p = url.searchParams

  // Source priority: explicit ?src → utm_source → referring page path → 'web'.
  let source = p.get('src') || p.get('utm_source') || ''
  if (!source) {
    const ref = request.headers.get('referer') || ''
    try {
      source = ref ? new URL(ref).pathname : ''
    } catch {
      /* ignore */
    }
  }
  source = (source || 'web').toLowerCase().slice(0, 60)

  const entry = {
    event: 'wa_join',
    source,
    utm_source: p.get('utm_source') || null,
    utm_medium: p.get('utm_medium') || null,
    utm_campaign: p.get('utm_campaign') || null,
  }

  // Show up in Workers observability logs (enabled in wrangler.jsonc).
  console.log(JSON.stringify(entry))

  // Best-effort per-source tally in KV (so totals are queryable). Never blocks
  // the redirect on error / missing binding (dev).
  try {
    const kv = (locals as any)?.runtime?.env?.AKU_KV
    if (kv) {
      const key = `wa-join:${source}`
      const current = parseInt((await kv.get(key)) || '0', 10) || 0
      await kv.put(key, String(current + 1))
      const total = parseInt((await kv.get('wa-join:_total')) || '0', 10) || 0
      await kv.put('wa-join:_total', String(total + 1))
    }
  } catch {
    /* tracking is best-effort */
  }

  return new Response(null, { status: 302, headers: { Location: WHATSAPP_INVITE } })
}
