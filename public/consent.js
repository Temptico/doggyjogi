// Cookie consent and Meta Pixel. A small plain script on every page (not the app bundle), so static pages stay
// free of the framework. What it does:
// - shows the banner (#consent) while no decision is stored, and reopens it from [data-consent-open];
// - stores the decision in localStorage ("dj_consent": "accepted" | "rejected");
// - loads the Meta Pixel only after "Sprejmi" and only if <html data-pixel> has an ID, then sends PageView;
// - ViewContent once the sizes section ([data-track-view]) is on screen;
// - Lead on the thanks page, with the event_id the form stored, so Meta deduplicates it against the
//   Conversions API event sent by functions/api/waitlist.ts;
// - window.djTrack(event, params, eventId) for the quiz (QuizStart, QuizComplete). Before consent it does nothing.
;(function () {
  var KEY = 'dj_consent'
  var root = document.documentElement
  var pixelId = root.getAttribute('data-pixel') || ''
  var STANDARD = { PageView: 1, ViewContent: 1, Lead: 1 }
  var loaded = false

  function getConsent() {
    try {
      return localStorage.getItem(KEY)
    } catch {
      return null
    }
  }

  function setConsent(value) {
    try {
      localStorage.setItem(KEY, value)
    } catch {
      // Storage blocked: the decision holds for this page view only.
    }
  }

  function loadPixel() {
    if (loaded || !pixelId) return
    loaded = true
    // Standard Meta Pixel bootstrap, without the inline snippet (the CSP allows no inline scripts).
    var n = (window.fbq = function () {
      if (n.callMethod) n.callMethod.apply(n, arguments)
      else n.queue.push(arguments)
    })
    if (!window._fbq) window._fbq = n
    n.push = n
    n.loaded = true
    n.version = '2.0'
    n.queue = []
    var s = document.createElement('script')
    s.async = true
    s.src = 'https://connect.facebook.net/en_US/fbevents.js'
    document.head.appendChild(s)
    window.fbq('init', pixelId)
    window.fbq('track', 'PageView')
    watchViews()
    fireLead()
  }

  window.djTrack = function (event, params, eventId) {
    if (!loaded || !window.fbq) return
    var options = eventId ? { eventID: eventId } : undefined
    window.fbq(STANDARD[event] ? 'track' : 'trackCustom', event, params || {}, options)
  }

  function watchViews() {
    var targets = document.querySelectorAll('[data-track-view]')
    if (!targets.length || !('IntersectionObserver' in window)) return
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return
          io.unobserve(entry.target)
          window.djTrack(entry.target.getAttribute('data-track-view'), { content_name: entry.target.id || 'section' })
        })
      },
      { threshold: 0.4 },
    )
    targets.forEach(function (t) {
      io.observe(t)
    })
  }

  function fireLead() {
    if (root.getAttribute('data-kind') !== 'thanks') return
    var lead
    try {
      lead = JSON.parse(sessionStorage.getItem('dj_lead') || 'null')
      sessionStorage.removeItem('dj_lead')
    } catch {
      return
    }
    if (!lead || !lead.eventId) return
    window.djTrack('Lead', { content_name: 'DoggyJogi ' + lead.size, velikost: lead.size }, lead.eventId)
  }

  function showBanner(show) {
    root.classList.toggle('dj-consent-open', show)
  }

  document.addEventListener('click', function (event) {
    var target = event.target.closest && event.target.closest('[data-consent],[data-consent-open]')
    if (!target) return
    if (target.hasAttribute('data-consent-open')) {
      showBanner(true)
      var first = document.querySelector('#consent [data-consent]')
      if (first) first.focus()
      return
    }
    var accepted = target.getAttribute('data-consent') === 'accept'
    var wasAccepted = getConsent() === 'accepted'
    setConsent(accepted ? 'accepted' : 'rejected')
    showBanner(false)
    if (accepted) loadPixel()
    // Withdrawing consent: reload so the Pixel that is already running stops.
    else if (wasAccepted) location.reload()
  })

  var decision = getConsent()
  if (decision === 'accepted') loadPixel()
  else if (decision !== 'rejected') showBanner(true)
})()
