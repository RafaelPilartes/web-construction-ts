import type { SiteCopy } from '../types/siteCopy.interface'
import { SectionHeading } from './SectionHeading'
import { revealDelay } from '../services/revealStyle'

const STAGGER_MS = [0, 50, 90, 120]

/** Material samples. The texture is pure CSS (see .swatch-* in index.css); hover lifts the sample and sweeps light across it. */
export function MaterialsSection({ copy }: { copy: SiteCopy['materials'] }) {
  return (
    <section aria-labelledby="materials-title" className="bg-grafite px-5 py-20 text-cal md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl [&_h2]:text-cal [&_p]:text-cal/75">
        <SectionHeading id="materials-title" copy={copy} layout="split" />
      </div>
      <ul className="mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-x-4 gap-y-10 md:mt-16 md:grid-cols-4 md:gap-6">
        {copy.items.map((item, index) => (
          <li key={item.id} data-reveal style={revealDelay(STAGGER_MS[index] ?? 0)}>
            <div className="swatch group">
              <div className={`swatch-face swatch-${item.id} aspect-[4/5] rounded-2xl`} aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-[1.2rem] leading-tight text-cal">{item.title}</h3>
            <p className="mt-2 text-pretty text-[0.92rem] leading-relaxed text-cal/70">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
