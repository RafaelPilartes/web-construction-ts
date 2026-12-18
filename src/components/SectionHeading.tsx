import type { SectionHeading as SectionHeadingCopy } from '../types/siteCopy.interface'
import { revealDelay } from '../services/revealStyle'

interface SectionHeadingProps {
  id: string
  copy: SectionHeadingCopy
  layout?: 'stacked' | 'split'
}

/** Kicker, title and intro shared by the content sections. */
export function SectionHeading({ id, copy, layout = 'stacked' }: SectionHeadingProps) {
  const split = layout === 'split'
  return (
    <div className={split ? 'grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end md:gap-14' : ''}>
      <div data-reveal>
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-laterite">{copy.kicker}</p>
        <h2 id={id} className="font-display text-balance text-[2rem] leading-[1.04] text-grafite md:text-[3rem]">
          {copy.title}
        </h2>
      </div>
      {copy.intro && (
        <p data-reveal style={revealDelay(60)} className={`text-pretty text-[1rem] leading-relaxed text-grafite-soft md:text-[1.08rem] ${split ? '' : 'mt-5 max-w-[38rem]'}`}>
          {copy.intro}
        </p>
      )}
    </div>
  )
}
