import type { PhaseId } from './phase.type'
import type { PhaseCopy } from './phaseCopy.interface'

export interface SiteCopy {
  meta: {
    title: string
    description: string
  }
  header: {
    homeLabel: string
    languageLabel: string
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
  }
  footer: {
    disclaimer: string
  }
}
