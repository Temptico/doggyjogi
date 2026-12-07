/** Wordmark: "DoggyJogi", always written as one word. The paw mark is drawn inline (no image request). */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-display text-2xl font-semibold ${className}`}>
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
        <circle cx="16" cy="16" r="16" fill="var(--dj-accent)" />
        <ellipse cx="16" cy="20" rx="6" ry="5" fill="var(--dj-ink)" />
        <circle cx="9.5" cy="13" r="2.6" fill="var(--dj-ink)" />
        <circle cx="13.5" cy="9" r="2.6" fill="var(--dj-ink)" />
        <circle cx="18.5" cy="9" r="2.6" fill="var(--dj-ink)" />
        <circle cx="22.5" cy="13" r="2.6" fill="var(--dj-ink)" />
      </svg>
      <span>
        Doggy<span className="text-accent-text">Jogi</span>
      </span>
    </span>
  )
}
