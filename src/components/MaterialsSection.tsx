import type { SiteCopy } from '../types/siteCopy.interface'
import { SectionHeading } from './SectionHeading'
import { revealDelay } from '../services/revealStyle'

const STAGGER_MS = [0, 50, 90, 120]

/** Material samples. The texture is pure CSS (see .swatch-* in index.css); hover lifts the sample and sweeps light across it. */
export function MaterialsSection({ copy }: { copy: SiteCopy['materials'] }) {
  return (
    <section data-theme="cal" aria-labelledby="materials-title" className="px-5 py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="materials-title" copy={copy} layout="split" />
      </div>
      <ul className="mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-x-4 gap-y-10 md:mt-16 md:grid-cols-4 md:gap-6">
        {copy.items.map((item, index) => (
          <li key={item.id} data-reveal style={revealDelay(STAGGER_MS[index] ?? 0)}>
            <div data-tilt className="swatch tilt-card group">
              <div className={`tilt-card-surface swatch-face swatch-${item.id} aspect-[4/5] rounded-2xl`} aria-hidden="true">
                <span className="tilt-card-glare" />
              </div>
            </div>
            <h3 className="mt-4 font-display text-[1.2rem] leading-tight text-(--theme-ink)">{item.title}</h3>
            <p className="mt-2 text-pretty text-[0.92rem] leading-relaxed text-(--theme-soft)">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
