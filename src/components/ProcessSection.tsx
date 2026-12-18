import type { SiteCopy } from '../types/siteCopy.interface'
import { SectionHeading } from './SectionHeading'
import { revealDelay } from '../services/revealStyle'

/** Non-uniform stagger, as in the choreography skill: each step arrives a little sooner after the previous one. */
const STEP_DELAYS_MS = [120, 190, 250, 300, 340]

export function ProcessSection({ copy }: { copy: SiteCopy['process'] }) {
  return (
    <section aria-labelledby="process-title" className="bg-areia/45 px-5 py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="process-title" copy={copy} />
        <ol data-reveal="group" className="process relative mt-12 grid gap-8 md:mt-16 md:grid-cols-5 md:gap-6">
          <span aria-hidden="true" className="process-line absolute bg-grafite/20 max-md:bottom-2 max-md:left-[0.6875rem] max-md:top-2 max-md:w-px md:left-0 md:right-0 md:top-[0.6875rem] md:h-px" />
          {copy.steps.map((step, index) => (
            <li
              key={step.title}
              className="process-step relative grid grid-cols-[1.5rem_1fr] gap-x-4 md:block"
              style={revealDelay(STEP_DELAYS_MS[index] ?? 0)}
            >
              <span
                aria-hidden="true"
                className="relative z-10 grid size-[1.375rem] place-items-center rounded-full border border-grafite/25 bg-cal font-mono text-[0.65rem] tabular-nums text-grafite"
              >
                {index + 1}
              </span>
              <div className="md:mt-6">
                <h3 className="font-display text-[1.2rem] leading-tight text-grafite">{step.title}</h3>
                <p className="mt-2 text-pretty text-[0.95rem] leading-relaxed text-grafite-soft">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
