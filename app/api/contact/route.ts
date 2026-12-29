import { Resend } from 'resend'
import { site } from '@/lib/site'

const MIN_FILL_TIME_MS = 3000
const RATE_LIMIT = { max: 5, windowMs: 10 * 60 * 1000 }
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

// Best-effort per-instance limiter; serverless instances don't share memory.
const hits = new Map<string, number[]>()

type ErrorCode = 'validation' | 'rateLimit' | 'tooFast' | 'notConfigured' | 'generic'

function fail(code: ErrorCode, status: number) {
  return Response.json({ ok: false, error: code }, { status })
}

function isRateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT.windowMs)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > RATE_LIMIT.max
}

function field(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max + 1) : ''
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin')
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host')
  if (origin && host && new URL(origin).host !== host) return fail('generic', 403)

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return fail('validation', 400)
  }

  // Honeypot filled in: pretend success so bots don't retry.
  if (field(body.website, 200)) return Response.json({ ok: true })

  const startedAt = Number(body.startedAt)
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_TIME_MS) return fail('tooFast', 400)

  const name = field(body.name, 80)
  const email = field(body.email, 120)
  const company = field(body.company, 80)
  const subject = field(body.subject, 150)
  const message = field(body.message, 2000)
  const lang = body.lang === 'en' ? 'en' : 'fr'

  const invalid =
    name.length < 2 ||
    name.length > 80 ||
    email.length > 120 ||
    !EMAIL_PATTERN.test(email) ||
    company.length > 80 ||
    subject.length < 2 ||
    subject.length > 150 ||
    message.length < 10 ||
    message.length > 2000 ||
    /[\r\n]/.test(name + email + subject)
  if (invalid) return fail('validation', 400)

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (isRateLimited(ip)) return fail('rateLimit', 429)

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('[contact] RESEND_API_KEY is not set')
    return fail('notConfigured', 503)
  }

  const from = process.env.RESEND_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>'
  const rows: [string, string][] = [
    ['Nom / Name', name],
    ['E-mail', email],
    ...(company ? ([['Entreprise / Company', company]] as [string, string][]) : []),
    ['Sujet / Subject', subject],
    ['Langue / Language', lang.toUpperCase()],
  ]

  const html = `
    <div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.5;color:#111">
      <h2 style="margin:0 0 16px">Nouveau message depuis le portfolio</h2>
      <table cellpadding="6" style="border-collapse:collapse">
        ${rows.map(([k, v]) => `<tr><td style="color:#555">${k}</td><td><strong>${escapeHtml(v)}</strong></td></tr>`).join('')}
      </table>
      <p style="margin:20px 0 6px;color:#555">Message :</p>
      <div style="white-space:pre-wrap;border-left:3px solid #2563eb;padding:8px 12px;background:#f5f7fb">${escapeHtml(message)}</div>
    </div>`
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nMessage:\n${message}`

  try {
    const resend = new Resend(apiKey)
    const { data, error } = await resend.emails.send({
      from,
      to: site.email,
      replyTo: email,
      subject: `[Portfolio] ${subject} — ${name}`,
      html,
      text,
    })
    if (error || !data?.id) {
      console.error('[contact] Resend error:', error)
      return fail('generic', 502)
    }
    return Response.json({ ok: true })
  } catch (err) {
    console.error('[contact] Unexpected error:', err)
    return fail('generic', 500)
  }
}
