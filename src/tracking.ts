/**
 * Browser-side helpers for measurement. The Meta Pixel itself is loaded by public/consent.js only after
 * the visitor accepts; track() is a no-op until then.
 */

export const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const
export type Utm = Partial<Record<(typeof UTM_KEYS)[number], string>>

/** UTM parameters of the landing URL, kept for the session so they survive moving between pages. */
export function readUtm(): Utm {
  const params = new URLSearchParams(location.search)
  const fromUrl: Utm = {}
  for (const k of UTM_KEYS) {
    const v = params.get(k)
    if (v) fromUrl[k] = v.slice(0, 100)
  }
  try {
    if (Object.keys(fromUrl).length) sessionStorage.setItem('dj_utm', JSON.stringify(fromUrl))
    else return JSON.parse(sessionStorage.getItem('dj_utm') ?? '{}') as Utm
  } catch {
    // Storage blocked: use what the URL has.
  }
  return fromUrl
}

/** Shared by the Pixel event and the Conversions API event, so Meta counts the sign-up once. */
export const newEventId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`

export function track(event: string, params?: Record<string, unknown>, eventId?: string) {
  window.djTrack?.(event, params, eventId)
}

/** The thanks page fires the Pixel Lead with this (public/consent.js), then removes it. */
export function rememberLead(lead: { eventId: string; size: string }) {
  try {
    sessionStorage.setItem('dj_lead', JSON.stringify(lead))
  } catch {
    // Storage blocked: the server-side event still counts the sign-up.
  }
}
