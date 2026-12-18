import type { PhaseId } from './phase.type'
import type { PhaseCopy } from './phaseCopy.interface'

export interface PhaseViewModel {
  id: PhaseId
  index: number
  number: number
  copy: PhaseCopy
}
