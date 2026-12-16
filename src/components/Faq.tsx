import { ChevronDown } from 'lucide-react'

/** Native <details> accordion: works without JavaScript and is announced correctly by screen readers. */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-3xl border border-line bg-white">
      {items.map((item) => (
        <details key={item.q} className="faq-item group px-5 sm:px-6">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
            <h3 className="font-sans text-base font-semibold">{item.q}</h3>
            <ChevronDown className="h-5 w-5 shrink-0 text-muted transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
          </summary>
          <p className="pb-5 leading-relaxed text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  )
}
