import { useLocalized } from '../../hooks/useLocalized'
import type { FaqItem } from '../../types/content/people.interface'
import { PlusIcon } from '../icons'

/** Questions and answers as native <details>, so they open without JavaScript and with the keyboard. */
export function FaqList({ items }: { items: FaqItem[] }) {
  const t = useLocalized()
  return (
    <ul className="border-t border-(--theme-line)">
      {items.map((item) => (
        <li key={item.question.pt} data-reveal className="border-b border-(--theme-line)">
          <details className="faq group">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-display text-[1.1rem] leading-snug text-(--theme-ink) md:text-[1.25rem] [&::-webkit-details-marker]:hidden">
              {t(item.question)}
              <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full border border-(--theme-line) transition-transform duration-300 ease-[var(--ease-out-quint)] group-open:rotate-45">
                <PlusIcon />
              </span>
            </summary>
            <p className="faq-answer max-w-[46rem] pb-6 pr-12 text-pretty leading-relaxed text-(--theme-soft)">{t(item.answer)}</p>
          </details>
        </li>
      ))}
    </ul>
  )
}
