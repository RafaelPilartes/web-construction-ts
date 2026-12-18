import type { StoreyLevel } from './storeyLevel.type'
import type { WallOpening } from './wallOpening.interface'

export interface WallDefinition {
  id: string
  level: StoreyLevel
  start: [number, number]
  end: [number, number]
  openings: WallOpening[]
  /** Interior partitions use the interior finish on both faces. */
  partition?: boolean
}
