import type { PhaseId } from '../types/phase.type'

export const PHASE_IDS: readonly PhaseId[] = [
  'terrain',
  'foundation',
  'structure',
  'walls',
  'roof',
  'interior',
] as const

export const PHASE_COUNT = PHASE_IDS.length

/** Number of transitions between stops; the scene timeline runs from 0 to this value. */
export const PHASE_TRANSITIONS = PHASE_COUNT - 1
