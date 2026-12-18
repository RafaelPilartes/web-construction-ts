import type { WallOpening } from './wallOpening.interface'

export interface WallDefinition {
  id: string
  start: [number, number]
  end: [number, number]
  openings: WallOpening[]
}
