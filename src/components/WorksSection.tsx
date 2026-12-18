import { WORK_IMAGE_SIZE, workImagePath } from '../constants/stills.constant'
import type { SiteCopy } from '../types/siteCopy.interface'
import { SectionHeading } from './SectionHeading'
import { revealDelay } from '../services/revealStyle'

const STAGGER_MS = [0, 70, 120]

export function WorksSection({ copy }: { copy: SiteCopy['works'] }) {
  return (
    <section aria-labelledby="works-title" className="px-5 py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="works-title" copy={copy} layout="split" />
        <ul className="mt-12 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-6">
          {copy.items.map((item, index) => (
            <li key={item.title} data-reveal style={revealDelay(STAGGER_MS[index] ?? 0)}>
              <figure className="group">
                <div className="relative overflow-hidden rounded-2xl bg-areia">
                  <img
                    src={workImagePath(index + 1)}
                    width={WORK_IMAGE_SIZE.width}
                    height={WORK_IMAGE_SIZE.height}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-300 ease-[var(--ease-out-quint)] hover-fine:group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-grafite px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-cal">
                    {copy.badge}
                  </span>
                </div>
                <figcaption className="mt-4">
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-grafite-soft">
                    {copy.badge} {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-1.5 font-display text-[1.3rem] leading-tight text-grafite">{item.title}</h3>
                  <p className="mt-2 text-pretty leading-relaxed text-grafite-soft">{item.body}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p data-reveal className="mt-10 font-mono text-xs text-grafite-soft">{copy.note}</p>
      </div>
    </section>
  )
}
