/**
 * POST /api/waitlist: waitlist sign-up (Cloudflare Pages Function).
 *
 * 1. Accepts JSON (the page's form with JavaScript) or a normal form post (no JavaScript, answered with a 303
 *    redirect to /hvala).
 * 2. Checks the honeypot, the e-mail, the consent checkbox and a basic per-IP rate limit.
 * 3. Writes the contact to Omnisend (subscribed, consent record, tags per quiz answer, custom properties).
 *    If Omnisend fails or has no key, the sign-up goes to Google Sheets through Apps Script instead.
 * 4. Sends the Lead event to the Meta Conversions API with the same event_id as the browser Pixel event,
 *    so Meta counts it once (after the response, via waitUntil).
 *
 * Secrets (Cloudflare Pages > Settings > Variables and Secrets, never in code or VITE_*):
 * OMNISEND_API_KEY, META_CAPI_TOKEN, SHEETS_FALLBACK_URL, SHEETS_FALLBACK_TOKEN, META_TEST_EVENT_CODE.
 */
import { config, type Lang } from '../../src/config.ts'
import { parseAnswers, recommend, waitlistTags, type QuizAnswers, type QuizResult } from '../../src/quiz.ts'

interface Env {
  OMNISEND_API_KEY?: string
  META_CAPI_TOKEN?: string
  META_TEST_EVENT_CODE?: string
  SHEETS_FALLBACK_URL?: string
  SHEETS_FALLBACK_TOKEN?: string
}

interface Signup {
  email: string
  name: string
  lang: Lang
  eventId: string
  answers?: QuizAnswers
  result?: QuizResult
  utm: Record<string, string>
  pageUrl: string
  ip: string
  userAgent: string
  at: string
  tags: string[]
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']

// Basic rate limit: at most LIMIT sign-up attempts per IP per WINDOW_MS. Kept in the isolate's memory, so it
// stops a burst from one client, not a distributed attack (add a Cloudflare WAF rate limiting rule for that).
const LIMIT = 5
const WINDOW_MS = 10 * 60 * 1000
const hits = new Map<string, number[]>()

function rateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > LIMIT
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } })

async function sha256(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

const cookie = (header: string | null, name: string) =>
  header
    ?.split(';')
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${name}=`))
    ?.slice(name.length + 1)

/** Reads the body as JSON or as form fields into one flat object. */
async function readBody(request: Request): Promise<{ data: Record<string, unknown>; isForm: boolean }> {
  const type = request.headers.get('content-type') ?? ''
  if (type.includes('application/json')) return { data: (await request.json()) as Record<string, unknown>, isForm: false }
  const form = await request.formData()
  const data: Record<string, unknown> = {}
  for (const [k, v] of form.entries()) if (typeof v === 'string') data[k] = v
  // A form post carries the quiz answers and UTM fields flat, as hidden inputs.
  data.answers = data
  data.utm = Object.fromEntries(UTM_KEYS.map((k) => [k, data[k]]).filter(([, v]) => v))
  data.consent = data.consent === 'true' || data.consent === 'on'
  // A plain form post (no JavaScript) cannot know the cookie decision, so it never goes to Meta.
  data.adsConsent = false
  data.spareCover = data.spareCover === 'true' || data.spareCover === 'on'
  return { data, isForm: true }
}

async function toOmnisend(s: Signup, env: Env): Promise<boolean> {
  if (!env.OMNISEND_API_KEY) return false
  const a = s.answers
  const customProperties: Record<string, string | number | boolean> = {
    waitlist_lang: s.lang,
    waitlist_signup_at: s.at,
    waitlist_event_id: s.eventId,
  }
  if (a && s.result) {
    Object.assign(customProperties, {
      dog_name: a.dogName,
      dog_breed: a.breed,
      dog_weight_kg: a.weightKg,
      dog_length_cm: a.lengthCm || '',
      dog_age: a.age,
      dog_sleep: a.sleep,
      dog_joints: a.joints,
      dog_urine: a.urine,
      budget: a.budget,
      recommended_size: s.result.size ?? 'none',
      recommended_model: s.result.model,
    })
  }
  for (const k of UTM_KEYS) if (s.utm[k]) customProperties[k] = s.utm[k].slice(0, 200)

  const res = await fetch(config.omnisend.apiUrl, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'X-API-KEY': env.OMNISEND_API_KEY },
    body: JSON.stringify({
      identifiers: [
        {
          type: 'email',
          id: s.email,
          channels: { email: { status: 'subscribed', statusChangedAt: s.at } },
          consent: { source: config.omnisend.consentSource, createdAt: s.at, ip: s.ip, userAgent: s.userAgent.slice(0, 500) },
        },
      ],
      ...(s.name ? { firstName: s.name } : {}),
      countryCode: s.lang === 'hr' ? 'HR' : 'SI',
      tags: s.tags,
      customProperties,
    }),
  })
  if (!res.ok) console.error(`Omnisend ${res.status}: ${(await res.text()).slice(0, 500)}`)
  return res.ok
}

async function toSheets(s: Signup, env: Env): Promise<boolean> {
  if (!env.SHEETS_FALLBACK_URL) return false
  const res = await fetch(env.SHEETS_FALLBACK_URL, {
    method: 'POST',
    headers: { 'content-type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({
      token: env.SHEETS_FALLBACK_TOKEN ?? '',
      at: s.at,
      email: s.email,
      name: s.name,
      lang: s.lang,
      size: s.result?.size ?? '',
      model: s.result?.model ?? '',
      ...(s.answers ?? {}),
      ...s.utm,
      tags: s.tags.join(', '),
      eventId: s.eventId,
      ip: s.ip,
    }),
    redirect: 'follow',
  })
  const text = await res.text()
  const ok = res.ok && text.includes('"ok":true')
  if (!ok) console.error(`Sheets fallback ${res.status}: ${text.slice(0, 300)}`)
  return ok
}

/** Lead to the Meta Conversions API. Sent only when the visitor accepted cookies on the banner (see README). */
async function toMeta(s: Signup, request: Request, env: Env): Promise<void> {
  const pixelId = config.measurement.metaPixelId
  if (!pixelId || !env.META_CAPI_TOKEN) return
  const cookies = request.headers.get('cookie')
  const fbp = cookie(cookies, '_fbp')
  const fbc = cookie(cookies, '_fbc') ?? (() => {
    // No _fbc cookie (Pixel not accepted): build it from the fbclid of the landing URL, as Meta documents.
    const fbclid = s.pageUrl ? new URL(s.pageUrl).searchParams.get('fbclid') : null
    return fbclid ? `fb.1.${Date.now()}.${fbclid}` : undefined
  })()
  const size = s.result?.size ?? 'none'
  const body: Record<string, unknown> = {
    data: [
      {
        event_name: 'Lead',
        event_time: Math.floor(Date.now() / 1000),
        event_id: s.eventId,
        action_source: 'website',
        event_source_url: s.pageUrl || config.siteUrl,
        user_data: {
          em: [await sha256(s.email.trim().toLowerCase())],
          ...(s.name ? { fn: [await sha256(s.name.trim().toLowerCase())] } : {}),
          country: [await sha256(s.lang === 'hr' ? 'hr' : 'si')],
          client_ip_address: s.ip || undefined,
          client_user_agent: s.userAgent || undefined,
          fbp,
          fbc,
        },
        custom_data: { content_name: `DoggyJogi ${size}`, velikost: size, model: s.result?.model ?? 'none' },
      },
    ],
  }
  if (env.META_TEST_EVENT_CODE) body.test_event_code = env.META_TEST_EVENT_CODE
  const res = await fetch(
    `https://graph.facebook.com/${config.measurement.metaGraphVersion}/${pixelId}/events?access_token=${encodeURIComponent(env.META_CAPI_TOKEN)}`,
    { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) },
  )
  if (!res.ok) console.error(`Meta CAPI ${res.status}: ${(await res.text()).slice(0, 500)}`)
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { request, env } = context
  let body: Awaited<ReturnType<typeof readBody>>
  try {
    body = await readBody(request)
  } catch {
    return json({ ok: false, error: 'bad_request' }, 400)
  }
  const { data, isForm } = body
  const lang: Lang = data.lang === 'hr' ? 'hr' : 'sl'
  const thanks = new URL(config.links.thanks[lang], request.url).toString()
  const home = new URL(config.links.home[lang], request.url).toString()
  // A refused form post (no JavaScript) goes back to the bottom form, to the message WaitlistForm shows for it.
  const fail = (error: 'email' | 'consent' | 'rate' | 'server', status: number) =>
    isForm
      ? Response.redirect(`${home}#final-form-${error === 'rate' || error === 'server' ? error : 'invalid'}`, 303)
      : json({ ok: false, error }, status)

  // Honeypot filled: answer as if it worked, store nothing.
  if (typeof data.website === 'string' && data.website.trim()) {
    return isForm ? Response.redirect(thanks, 303) : json({ ok: true })
  }

  const email = typeof data.email === 'string' ? data.email.trim().slice(0, 254) : ''
  if (!EMAIL_RE.test(email)) return fail('email', 400)
  if (data.consent !== true) return fail('consent', 400)

  const ip = request.headers.get('cf-connecting-ip') ?? ''
  if (rateLimited(ip || 'unknown')) return fail('rate', 429)

  const answers = data.answers && typeof data.answers === 'object' ? parseAnswers(data.answers as Record<string, unknown>) : undefined
  const result = answers ? recommend(answers) : undefined
  const utmRaw = (data.utm && typeof data.utm === 'object' ? data.utm : {}) as Record<string, unknown>
  const utm = Object.fromEntries(UTM_KEYS.filter((k) => typeof utmRaw[k] === 'string' && utmRaw[k]).map((k) => [k, String(utmRaw[k]).slice(0, 100)]))
  const eventId = typeof data.eventId === 'string' && /^[\w-]{8,64}$/.test(data.eventId) ? data.eventId : crypto.randomUUID()
  const pageUrl = typeof data.pageUrl === 'string' && data.pageUrl.startsWith('http') ? data.pageUrl.slice(0, 500) : request.headers.get('referer') ?? ''

  const signup: Signup = {
    email,
    name: typeof data.name === 'string' ? data.name.trim().slice(0, 80) : '',
    lang,
    eventId,
    answers,
    result,
    utm,
    pageUrl,
    ip,
    userAgent: request.headers.get('user-agent') ?? '',
    at: new Date().toISOString(),
    tags: waitlistTags({ lang, answers, result, utmSource: utm.utm_source, spareCover: data.spareCover === true }),
  }

  let stored = false
  try {
    stored = await toOmnisend(signup, env)
  } catch (e) {
    console.error('Omnisend error', e)
  }
  if (!stored) {
    try {
      stored = await toSheets(signup, env)
    } catch (e) {
      console.error('Sheets fallback error', e)
    }
  }
  if (!stored) return fail('server', 502)

  if (data.adsConsent === true) context.waitUntil(toMeta(signup, request, env).catch((e) => console.error('Meta CAPI error', e)))

  return isForm ? Response.redirect(thanks, 303) : json({ ok: true, eventId })
}

export const onRequest: PagesFunction<Env> = async () => json({ ok: false, error: 'method_not_allowed' }, 405)
