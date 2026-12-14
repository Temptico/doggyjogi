/**
 * Wordmark: "DoggyJogi", always written as one word. The paw mark is drawn inline (no image request).
 * onPlum: version for plum backgrounds (butter disc with a plum paw, white wordmark, butter "Jogi").
 */
export function Logo({ className = '', onPlum = false }: { className?: string; onPlum?: boolean }) {
  const disc = onPlum ? 'var(--dj-butter)' : 'var(--dj-plum)'
  const mark = onPlum ? 'var(--dj-plum)' : 'var(--dj-butter)'
  return (
    <span className={`inline-flex items-center gap-2 font-display text-2xl font-semibold ${className}`}>
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
        <circle cx="16" cy="16" r="16" fill={disc} />
        <ellipse cx="16" cy="20" rx="6" ry="5" fill={mark} />
        <circle cx="9.5" cy="13" r="2.6" fill={mark} />
        <circle cx="13.5" cy="9" r="2.6" fill={mark} />
        <circle cx="18.5" cy="9" r="2.6" fill={mark} />
        <circle cx="22.5" cy="13" r="2.6" fill={mark} />
      </svg>
      <span className={onPlum ? 'text-white' : 'text-plum'}>
        Doggy<span className={onPlum ? 'text-butter' : undefined}>Jogi</span>
      </span>
    </span>
  )
}
