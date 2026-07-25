/**
 * Per-mentee mentoring recordings — stored in Cloudflare KV (AKU_KV) under
 * `mrec:<email>` as a JSON array. Each recording is just metadata + a link to
 * the actual video (Google Drive / YouTube unlisted / Loom / any URL); we never
 * host the file. Access control = the page is login-gated and we only ever read
 * the *logged-in user's own* key, so a mentee only sees their own sessions.
 *
 * Adding/removing is staff-only (see isMentoringAdmin + the /api/mentoring/*
 * endpoints). The admin types the mentee's account email; it must match the
 * email they log into sharing.sarbeh.com with.
 */

export type MentoringRecording = {
  id: string
  title: string
  date: string // free-form display, e.g. "9 Juni 2026" or "2026-06-09"
  url: string
  notes?: string
  createdAt: number
}

/**
 * Who can add/manage recordings. Founderplus staff (@founderplus.id) always
 * can. Add Ibrahim's login email here if he signs in with a non-staff address.
 */
export const MENTORING_ADMIN_EMAILS: string[] = [
  'eternalprosperity123@gmail.com', // Ibrahim — add/remove emails freely
]

const STAFF_DOMAIN = '@founderplus.id'

export function normEmail(email: string | null | undefined): string {
  return (email ?? '').toLowerCase().trim()
}

export function isMentoringAdmin(email: string | null | undefined): boolean {
  const e = normEmail(email)
  if (!e) return false
  return e.endsWith(STAFF_DOMAIN) || MENTORING_ADMIN_EMAILS.map((x) => x.toLowerCase()).includes(e)
}

function key(email: string): string {
  return `mrec:${normEmail(email)}`
}

// Minimal structural type so this file needs no Workers type import.
type KV = {
  get(key: string): Promise<string | null>
  put(key: string, value: string): Promise<void>
  list(opts?: { prefix?: string }): Promise<{ keys: { name: string }[] }>
}

export async function listRecordings(kv: KV, email: string): Promise<MentoringRecording[]> {
  const raw = await kv.get(key(email))
  if (!raw) return []
  try {
    const arr = JSON.parse(raw)
    return Array.isArray(arr) ? (arr as MentoringRecording[]) : []
  } catch {
    return []
  }
}

async function save(kv: KV, email: string, list: MentoringRecording[]): Promise<void> {
  await kv.put(key(email), JSON.stringify(list))
}

export async function addRecording(kv: KV, email: string, rec: MentoringRecording): Promise<void> {
  const list = await listRecordings(kv, email)
  list.unshift(rec)
  await save(kv, email, list)
}

export async function deleteRecording(kv: KV, email: string, id: string): Promise<void> {
  const list = (await listRecordings(kv, email)).filter((r) => r.id !== id)
  await save(kv, email, list)
}

/** Every recording across all mentees — staff admin view only. */
export async function listAllRecordings(
  kv: KV,
): Promise<(MentoringRecording & { email: string })[]> {
  const { keys } = await kv.list({ prefix: 'mrec:' })
  const out: (MentoringRecording & { email: string })[] = []
  for (const k of keys) {
    const email = k.name.slice('mrec:'.length)
    const recs = await listRecordings(kv, email)
    for (const r of recs) out.push({ email, ...r })
  }
  out.sort((a, b) => b.createdAt - a.createdAt)
  return out
}

// ── Embedding ──────────────────────────────────────────────────────────────

export type Embed = { kind: 'youtube' | 'drive' | 'loom' | 'link'; src?: string }

/** Turn a share URL into an embeddable iframe src (or fall back to a link). */
export function toEmbed(url: string): Embed {
  const u = url.trim()
  let m: RegExpMatchArray | null

  m = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([\w-]{11})/)
  if (m) return { kind: 'youtube', src: `https://www.youtube.com/embed/${m[1]}` }

  m = u.match(/drive\.google\.com\/file\/d\/([\w-]+)/)
  if (m) return { kind: 'drive', src: `https://drive.google.com/file/d/${m[1]}/preview` }

  m = u.match(/loom\.com\/(?:share|embed)\/([\w-]+)/)
  if (m) return { kind: 'loom', src: `https://www.loom.com/embed/${m[1]}` }

  return { kind: 'link' }
}
