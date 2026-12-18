import { revealDelay } from '../services/revealStyle'
import type { SectionHeading as SectionHeadingCopy } from '../types/siteCopy.interface'

interface SectionHeadingProps {
  id: string
  copy: SectionHeadingCopy
  layout?: 'stacked' | 'split'
}

/** Kicker, title (revealed line by line) and intro shared by the content sections. Colours follow the section theme. */
export function SectionHeading({ id, copy, layout = 'stacked' }: SectionHeadingProps) {
  const split = layout === 'split'
  return (
    <div className={split ? 'grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end md:gap-14' : ''}>
      <div>
        <p data-reveal className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-(--theme-accent)">
          {copy.kicker}
        </p>
        <h2 key={copy.title} id={id} data-split="lines" className="font-display text-[2rem] leading-[1.04] text-(--theme-ink) md:text-[3rem]">
          {copy.title}
        </h2>
      </div>
      {copy.intro && (
        <p data-reveal style={revealDelay(120)} className={`text-pretty text-[1rem] leading-relaxed text-(--theme-soft) md:text-[1.08rem] ${split ? '' : 'mt-5 max-w-[38rem]'}`}>
          {copy.intro}
        </p>
      )}
    </div>
  )
}
