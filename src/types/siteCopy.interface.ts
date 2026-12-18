import type { PagesCopy } from './pagesCopy.interface'
import type { FacadeFinish } from './facadeFinish.type'
import type { PhaseId } from './phase.type'
import type { PhaseCopy } from './phaseCopy.interface'

export interface TitledText {
  title: string
  body: string
}

export interface SectionHeading {
  kicker: string
  title: string
  intro?: string
}

export interface SiteCopy {
  meta: {
    title: string
    description: string
  }
  header: {
    homeLabel: string
    languageLabel: string
    skipToContent: string
  }
  intro: {
    eyebrow: string
  }
  phases: Record<PhaseId, PhaseCopy>
  rail: {
    label: string
    phaseOf: string
  }
  scene: {
    loading: string
    progress: string
  }
  showcase: SectionHeading & {
    hint: string
    hintTouch: string
    modelLabel: string
    keyboardHint: string
    facadeLabel: string
    finishes: Record<FacadeFinish, string>
    lightLabel: string
    day: string
    night: string
    viewLabel: string
    assembled: string
    exploded: string
    zoomIn: string
    zoomOut: string
    reset: string
    staticNote: string
    stillAlt: string
  }
  works: {
    /** Alt text of the 3D house image that flies from the process section into the works strip. */
    coverAlt: string
  }
  pages: PagesCopy
}
