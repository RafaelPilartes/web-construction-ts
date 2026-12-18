import { revealDelay } from '../services/revealStyle'
import type { SiteCopy } from '../types/siteCopy.interface'
import { SectionHeading } from './SectionHeading'

const pad = (value: number) => String(value).padStart(2, '0')
const STAGGER_MS = [0, 50, 90, 120]

export function ServicesSection({ copy }: { copy: SiteCopy['services'] }) {
  return (
    <section id="services" data-theme="cal" aria-labelledby="services-title" className="scroll-mt-20 px-5 py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="services-title" copy={copy} layout="split" />
        <ul className="mt-12 grid border-t border-(--theme-line) md:mt-16 md:grid-cols-2">
          {copy.items.map((item, index) => (
            <li
              key={item.title}
              data-reveal
              style={revealDelay(STAGGER_MS[index] ?? 0)}
              className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-(--theme-line) py-7 md:py-9 md:pr-10 md:[&:nth-child(even)]:border-l md:[&:nth-child(even)]:pl-10"
            >
              <span className="pt-1.5 font-mono text-xs tabular-nums text-(--theme-accent)">{pad(index + 1)}</span>
              <div>
                <h3 className="font-display text-[1.35rem] leading-tight text-(--theme-ink) md:text-[1.55rem]">{item.title}</h3>
                <p className="mt-3 max-w-[30rem] text-pretty leading-relaxed text-(--theme-soft)">{item.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
