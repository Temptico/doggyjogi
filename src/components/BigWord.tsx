/**
 * A large, faint word behind a section's content. Decorative only (aria-hidden).
 * It drifts sideways while the section scrolls through the viewport, with CSS scroll-driven animation
 * (no JavaScript). Browsers without it, and prefers-reduced-motion, show it still. See .big-word in index.css.
 * The parent needs `relative overflow-x-clip` and its content `relative`.
 */
export function BigWord({ word, tone = 'soft' }: { word: string; tone?: 'soft' | 'light' }) {
  return (
    <span aria-hidden="true" className={`big-word ${tone === 'light' ? 'big-word-light' : ''}`}>
      {word}
    </span>
  )
}
