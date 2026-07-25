import type { APIRoute } from 'astro'
import { verifySession } from '../../../lib/auth'
import { addRecording, isMentoringAdmin } from '../../../lib/mentoring'

export const prerender = false

interface CFEnv {
  AKU_KV?: KVNamespace
}
function getKV(locals: App.Locals): KVNamespace | undefined {
  const runtime = (locals as unknown as { runtime?: { env?: CFEnv } }).runtime
  return runtime?.env?.AKU_KV
}

// POST /api/mentoring/add — staff only. Form-encoded: email,title,date,url,notes
export const POST: APIRoute = async ({ request, locals, redirect }) => {
  const profile = await verifySession(request.headers.get('Cookie') ?? undefined)
  if (!isMentoringAdmin(profile?.email)) return new Response('Forbidden', { status: 403 })

  const kv = getKV(locals)
  if (!kv) return new Response('KV unavailable', { status: 500 })

  const form = await request.formData()
  const email = String(form.get('email') ?? '').trim()
  const title = String(form.get('title') ?? '').trim()
  const date = String(form.get('date') ?? '').trim()
  const url = String(form.get('url') ?? '').trim()
  const notes = String(form.get('notes') ?? '').trim()

  if (!email || !title || !url) return redirect('/mentoring/admin?err=missing')

  await addRecording(kv, email, {
    id: crypto.randomUUID(),
    title,
    date: date || new Date().toISOString().slice(0, 10),
    url,
    notes: notes || undefined,
    createdAt: Date.now(),
  })

  return redirect('/mentoring/admin?ok=1')
}
