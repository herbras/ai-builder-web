import type { APIRoute } from 'astro'
import { verifySession } from '../../../lib/auth'
import { deleteRecording, isMentoringAdmin } from '../../../lib/mentoring'

export const prerender = false

interface CFEnv {
  AKU_KV?: KVNamespace
}
function getKV(locals: App.Locals): KVNamespace | undefined {
  const runtime = (locals as unknown as { runtime?: { env?: CFEnv } }).runtime
  return runtime?.env?.AKU_KV
}

// POST /api/mentoring/delete — staff only. Form-encoded: email,id
export const POST: APIRoute = async ({ request, locals, redirect }) => {
  const profile = await verifySession(request.headers.get('Cookie') ?? undefined)
  if (!isMentoringAdmin(profile?.email)) return new Response('Forbidden', { status: 403 })

  const kv = getKV(locals)
  if (!kv) return new Response('KV unavailable', { status: 500 })

  const form = await request.formData()
  const email = String(form.get('email') ?? '').trim()
  const id = String(form.get('id') ?? '').trim()
  if (!email || !id) return redirect('/mentoring/admin?err=missing')

  await deleteRecording(kv, email, id)
  return redirect('/mentoring/admin?ok=deleted')
}
