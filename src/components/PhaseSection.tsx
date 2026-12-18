import type { Ref } from 'react'
import { PHASE_COUNT } from '../constants/phases.constant'
import type { PhaseViewModel } from '../types/phaseViewModel.interface'
import { PhaseStill } from './PhaseStill'

interface PhaseSectionProps {
  phase: PhaseViewModel
  eyebrow: string
  phaseOf: string
  animated: boolean
  sectionRef?: Ref<HTMLElement>
}

const pad = (value: number) => String(value).padStart(2, '0')

export function PhaseSection({ phase, eyebrow, phaseOf, animated, sectionRef }: PhaseSectionProps) {
  const isFirst = phase.index === 0
  // Inside the house, window frames, the tree and the door jamb pass behind the text during the walk in:
  // that stop gets the same frosted cal plate as the phone cards, on every screen.
  const plated = phase.id === 'interior'
  const Heading = isFirst ? 'h1' : 'h2'
  const headingId = `phase-${phase.id}-title`

  const textBlock = (
    <div
      data-phase-text
      className={
        animated
          ? `pointer-events-auto max-md:rounded-2xl max-md:bg-cal/88 max-md:p-5 max-md:shadow-[0_1px_0_rgba(31,30,27,0.06),0_12px_32px_-12px_rgba(31,30,27,0.25)] max-md:backdrop-blur-md md:max-w-[29rem] ${
              plated ? 'md:max-w-[31rem] md:rounded-[1.75rem] md:bg-cal/90 md:p-8 md:shadow-[0_1px_0_rgba(31,30,27,0.06),0_24px_48px_-24px_rgba(31,30,27,0.4)] md:backdrop-blur-lg' : ''
            }`
          : 'max-w-[34rem]'
      }
    >
      {isFirst && <p className="mb-5 font-mono text-xs uppercase tracking-[0.14em] text-laterite">{eyebrow}</p>}
      <p className="mb-3 flex items-center gap-3 font-mono text-xs text-grafite-soft">
        <span className="tabular-nums">
          {pad(phase.number)} {phaseOf} {pad(PHASE_COUNT)}
        </span>
        <span aria-hidden="true" className="h-px w-6 bg-grafite/25" />
        <span className="uppercase tracking-[0.12em]">{phase.copy.kicker}</span>
      </p>
      <Heading
        key={phase.copy.title}
        id={headingId}
        data-hero-split={isFirst && animated ? '' : undefined}
        className={`font-display text-grafite ${isFirst ? '' : 'text-balance'} ${
          isFirst ? 'text-[2.15rem] leading-[1.02] md:text-[3.6rem]' : 'text-[1.8rem] leading-[1.05] md:text-[2.75rem]'
        }`}
      >
        {phase.copy.title}
      </Heading>
      <p className="mt-4 text-pretty text-[0.98rem] leading-relaxed text-grafite-soft md:mt-6 md:text-[1.08rem]">{phase.copy.body}</p>
    </div>
  )

  if (!animated) {
    return (
      <section ref={sectionRef} data-phase-section aria-labelledby={headingId} className="px-5 py-14 md:px-10 md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[1.25fr_1fr] md:gap-14">
          <PhaseStill
            stopNumber={phase.number}
            alt={phase.copy.stillAlt}
            eager={isFirst}
            className="h-auto w-full rounded-2xl bg-areia object-cover"
          />
          {textBlock}
        </div>
      </section>
    )
  }

  return (
    <section
      ref={sectionRef}
      data-phase-section
      aria-labelledby={headingId}
      className="pointer-events-none relative flex min-h-svh items-end px-4 pb-[6svh] md:items-center md:px-[6vw] md:pb-0"
    >
      {textBlock}
    </section>
  )
}
