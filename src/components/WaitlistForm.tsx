import { useEffect, useRef, useState, type FormEvent } from 'react'
import { config, type Lang } from '../config'
import { dict, fill } from '../i18n'
import { promises } from '../promises'
import type { QuizAnswers, QuizResult } from '../quiz'
import { newEventId, readUtm, rememberLead, UTM_KEYS } from '../tracking'

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

type Status = 'idle' | 'sending' | 'error' | 'rate'

/**
 * Waitlist form. With JavaScript it posts JSON to /api/waitlist and moves to /hvala; without it the browser
 * posts the same fields as a normal form and the Function redirects. Quiz answers travel as hidden fields.
 * Without JavaScript the browser's own validation checks the fields (noValidate is set only once the script runs),
 * and when the Function still refuses the post it redirects to #<id>-invalid, -server or -rate: the matching
 * message below is hidden until it is the :target.
 */
/** Cookie banner decision (public/consent.js). Only "accepted" lets the Function send the Lead to Meta. */
function hasAdsConsent(): boolean {
  try {
    return localStorage.getItem('dj_consent') === 'accepted'
  } catch {
    return false
  }
}

export function WaitlistForm({
  lang,
  id,
  answers,
  result,
}: {
  lang: Lang
  /** Prefix for element ids (the page has two forms). */
  id: string
  answers?: QuizAnswers
  result?: QuizResult
}) {
  const t = dict[lang].form
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [consent, setConsent] = useState(false)
  const [spareCover, setSpareCover] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; consent?: string }>({})
  const [status, setStatus] = useState<Status>('idle')
  const formRef = useRef<HTMLFormElement>(null)
  useEffect(() => {
    if (formRef.current) formRef.current.noValidate = true
  }, [])

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const next = {
      email: EMAIL_RE.test(email.trim()) ? undefined : t.errors.email,
      consent: consent ? undefined : t.errors.consent,
    }
    setErrors(next)
    if (next.email || next.consent) {
      form.querySelector<HTMLElement>(next.email ? `#${id}-email` : `#${id}-consent`)?.focus()
      return
    }

    setStatus('sending')
    const eventId = newEventId()
    const honeypot = (form.elements.namedItem('website') as HTMLInputElement | null)?.value ?? ''
    try {
      const res = await fetch(config.links.api, {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          name: name.trim(),
          consent: true,
          adsConsent: hasAdsConsent(),
          spareCover,
          lang,
          eventId,
          answers,
          utm: readUtm(),
          pageUrl: location.href,
          website: honeypot,
        }),
      })
      if (res.status === 429) return setStatus('rate')
      if (!res.ok) return setStatus('error')
      rememberLead({ eventId, size: result?.size ?? 'none' })
      location.assign(config.links.thanks[lang])
    } catch {
      setStatus('error')
    }
  }

  const hidden: Record<string, string | number> = { lang }
  if (answers) Object.assign(hidden, answers)

  return (
    <form ref={formRef} action={config.links.api} method="post" onSubmit={onSubmit} className="space-y-4">
      {(['invalid', 'server', 'rate'] as const).map((k) => (
        <p key={k} id={`${id}-${k}`} className="hidden rounded-xl border-2 border-error p-3 text-sm font-semibold text-error target:block">
          {t.errors[k]}
        </p>
      ))}
      {Object.entries(hidden).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={String(v)} />
      ))}
      {/* Filled from the URL on submit by readUtm(); kept as names for the no-JavaScript post. */}
      {UTM_KEYS.map((k) => (
        <input key={k} type="hidden" name={k} value="" />
      ))}

      <div>
        <label htmlFor={`${id}-email`} className="mb-1.5 block font-semibold">
          {t.email}
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          placeholder={t.emailPlaceholder}
          value={email}
          onInput={(e) => setEmail(e.currentTarget.value)}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? `${id}-email-error` : undefined}
          className="field"
        />
        {errors.email && (
          <p id={`${id}-email-error`} className="mt-1.5 text-sm font-semibold text-error">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={`${id}-name`} className="mb-1.5 block font-semibold">
          {t.name} <span className="font-normal text-muted">{t.optional}</span>
        </label>
        <input
          id={`${id}-name`}
          name="name"
          type="text"
          autoComplete="given-name"
          maxLength={80}
          value={name}
          onInput={(e) => setName(e.currentTarget.value)}
          className="field"
        />
      </div>

      {/* Honeypot: hidden from people and screen readers, bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-website`}>{t.honeypot}</label>
        <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {promises.spareCoverDiscount !== false && (
        <div className="flex items-start gap-3">
          <input
            id={`${id}-spare`}
            name="spareCover"
            type="checkbox"
            value="true"
            checked={spareCover}
            onChange={(e) => setSpareCover(e.currentTarget.checked)}
            className="mt-0.5 h-6 w-6 shrink-0 accent-plum"
          />
          <label htmlFor={`${id}-spare`} className="text-sm leading-relaxed">
            {fill(dict[lang].upgrade.spareCover, { percent: promises.spareCoverDiscount })}
          </label>
        </div>
      )}

      <div>
        <div className="flex items-start gap-3">
          <input
            id={`${id}-consent`}
            name="consent"
            type="checkbox"
            value="true"
            required
            checked={consent}
            onChange={(e) => setConsent(e.currentTarget.checked)}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? `${id}-consent-error` : undefined}
            className="mt-0.5 h-6 w-6 shrink-0 accent-plum"
          />
          <label htmlFor={`${id}-consent`} className="text-sm leading-relaxed">
            {t.consent}{' '}
            <a href={config.links.privacy[lang]} className="text-plum underline underline-offset-2">
              {t.privacyLink}
            </a>
          </label>
        </div>
        {errors.consent && (
          <p id={`${id}-consent-error`} className="mt-1.5 text-sm font-semibold text-error">
            {errors.consent}
          </p>
        )}
      </div>

      <button type="submit" className="btn-primary w-full" disabled={status === 'sending'} aria-disabled={status === 'sending'}>
        {status === 'sending' ? t.sending : t.submit}
      </button>

      <p role="alert" className="text-sm font-semibold text-error empty:hidden">
        {status === 'error' ? t.errors.server : status === 'rate' ? t.errors.rate : ''}
      </p>
    </form>
  )
}
