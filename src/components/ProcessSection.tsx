import { HOUSE_COVER_SRC } from '../constants/stills.constant'
import { revealDelay } from '../services/revealStyle'
import type { SiteCopy } from '../types/siteCopy.interface'
import { SectionHeading } from './SectionHeading'

/** Non-uniform stagger, as in the choreography skill: each step arrives a little sooner after the previous one. */
const STEP_DELAYS_MS = [120, 190, 250, 300, 340]


export function ProcessSection({ copy, coverAlt }: { copy: SiteCopy['process']; coverAlt: string }) {
  return (
    <section data-theme="areia" aria-labelledby="process-title" className="px-5 py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <SectionHeading id="process-title" copy={copy} />
          <div className="relative w-44 justify-self-start md:w-56 md:justify-self-end">
            <img
              data-flip-id="house-cover"
              data-flip-role="source"
              src={HOUSE_COVER_SRC}
              width={1600}
              height={1000}
              alt={coverAlt}
              loading="lazy"
              className="relative aspect-[4/3] w-full rounded-xl object-cover shadow-[0_14px_30px_-18px_rgba(31,30,27,0.55)]"
            />
          </div>
        </div>
        <ol data-reveal="group" className="relative mt-12 grid gap-8 md:mt-16 md:grid-cols-5 md:gap-6">
          <span aria-hidden="true" className="process-line absolute bg-(--theme-line) max-md:bottom-2 max-md:left-[0.6875rem] max-md:top-2 max-md:w-px md:left-0 md:right-0 md:top-[0.6875rem] md:h-px" />
          {copy.steps.map((step, index) => (
            <li key={step.title} className="process-step relative grid grid-cols-[1.5rem_1fr] gap-x-4 md:block" style={revealDelay(STEP_DELAYS_MS[index] ?? 0)}>
              <span
                aria-hidden="true"
                className="relative z-10 grid size-[1.375rem] place-items-center rounded-full border border-(--theme-line) bg-(--theme-bg) font-mono text-[0.65rem] tabular-nums text-(--theme-ink)"
              >
                {index + 1}
              </span>
              <div className="md:mt-6">
                <h3 className="font-display text-[1.2rem] leading-tight text-(--theme-ink)">{step.title}</h3>
                <p className="mt-2 text-pretty text-[0.95rem] leading-relaxed text-(--theme-soft)">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
