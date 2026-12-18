import type { Vec3Tuple } from '../types/vec3.type'

/** The street and the neighbourhood around the plot. Measurements in metres. */
export const SIDEWALK = { minZ: 9.3, maxZ: 11.6, height: 0.14 }
export const STREET = { minZ: 11.6, maxZ: 18.6 }
export const FAR_SIDEWALK = { minZ: 18.6, maxZ: 20.9 }
export const STREET_LENGTH = 200

export interface NeighbourHouse {
  position: Vec3Tuple
  size: Vec3Tuple
  /** Optional smaller upper volume, as a fraction of the base footprint. */
  upper?: { width: number; depth: number; offsetX: number }
}

/** Plain volumes, lighter than the house and softened by the fog. */
export const NEIGHBOURS: NeighbourHouse[] = [
  { position: [-36, 0, -2], size: [11, 3.4, 9], upper: { width: 0.65, depth: 0.8, offsetX: -1.5 } },
  { position: [36, 0, -3], size: [10, 3.4, 10] },
  { position: [-20, 0, 36], size: [12, 3.4, 9], upper: { width: 0.7, depth: 0.85, offsetX: 1.5 } },
  { position: [2, 0, 37], size: [11, 3.4, 10] },
  { position: [24, 0, 36], size: [10, 3.4, 9], upper: { width: 0.6, depth: 0.8, offsetX: -1 } },
  { position: [-10, 0, -36], size: [12, 3.4, 9], upper: { width: 0.7, depth: 0.8, offsetX: 0 } },
  { position: [16, 0, -36], size: [10, 3.4, 9] },
]

/** Street trees stay off the camera's sight lines to the house. */
export const STREET_TREES: Vec3Tuple[] = [
  [-44, 0, 10.6],
  [17, 0, 10.6],
  [30, 0, 10.6],
]

export const STREET_LAMPS: Vec3Tuple[] = [
  [-46, 0, 11.2],
  [24, 0, 11.2],
]
