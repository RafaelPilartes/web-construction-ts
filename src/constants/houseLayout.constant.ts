import type { Footprint } from '../types/footprint.interface'
import type { WallDefinition } from '../types/wallDefinition.interface'

/**
 * Contemporary two-storey house. All measurements in metres.
 * The street is towards +z, the back garden and pool towards -z. Ground level is y = 0.
 */
export const FLOOR_LEVEL = 0.35
export const SLAB_THICKNESS = 0.25
export const STOREY_HEIGHT = 3.2
export const WALL_HEIGHT = STOREY_HEIGHT - SLAB_THICKNESS
export const UPPER_FLOOR_LEVEL = FLOOR_LEVEL + STOREY_HEIGHT
/** Top of the roof slab. */
export const ROOF_LEVEL = UPPER_FLOOR_LEVEL + STOREY_HEIGHT
export const PARAPET_HEIGHT = 0.55
export const WALL_THICKNESS = 0.22
export const COLUMN_SIZE = 0.3
/**
 * Distance from a volume's outer face to the centre line of its columns and edge beams. The extra 3 cm keeps the
 * concrete just behind the render: a column face in the same plane as a wall face z-fights (flickers) on screen.
 */
export const STRUCTURE_INSET = COLUMN_SIZE / 2 + 0.03
/** Edge beams stop this far short of the outer faces, so their ends sit inside the corner columns. */
export const BEAM_END_INSET = 0.04
export const BEAM_DEPTH = 0.3

/** Outer faces of each volume. */
export const GROUND_FOOTPRINT: Footprint = { minX: -6, maxX: 3, minZ: -4.5, maxZ: 4.5 }
export const GARAGE_FOOTPRINT: Footprint = { minX: 3, maxX: 8, minZ: -1.5, maxZ: 4.5 }
/** The upper floor cantilevers one metre over the side garden. */
export const UPPER_FOOTPRINT: Footprint = { minX: -7, maxX: 3, minZ: -4.5, maxZ: 4.5 }

const HALF_WALL = WALL_THICKNESS / 2
const FRONT_LINE = GROUND_FOOTPRINT.maxZ - HALF_WALL
const BACK_LINE = GROUND_FOOTPRINT.minZ + HALF_WALL
const INNER_FRONT = FRONT_LINE - HALF_WALL
const INNER_BACK = BACK_LINE + HALF_WALL

export const GROUND_PARTITION_X = 0.25
export const UPPER_PARTITION_X = -2.4

export const DOOR_CENTER_X = -1
export const DOOR_WIDTH = 1.1
export const DOOR_HEIGHT = 2.6
export const FRONT_WALL_Z = FRONT_LINE

export const WALLS: WallDefinition[] = [
  // Ground floor
  {
    id: 'ground-front',
    level: 'ground',
    start: [GROUND_FOOTPRINT.minX, FRONT_LINE],
    end: [GROUND_FOOTPRINT.maxX, FRONT_LINE],
    openings: [
      { offset: 1.9, width: 2.2, bottom: 0.9, top: 2.5, kind: 'window' },
      { offset: DOOR_CENTER_X - GROUND_FOOTPRINT.minX, width: DOOR_WIDTH, bottom: 0, top: DOOR_HEIGHT, kind: 'door' },
      { offset: 7.65, width: 1.5, bottom: 1, top: 2.4, kind: 'window' },
    ],
  },
  {
    id: 'ground-back',
    level: 'ground',
    start: [GROUND_FOOTPRINT.minX, BACK_LINE],
    end: [GROUND_FOOTPRINT.maxX, BACK_LINE],
    openings: [
      { offset: 3, width: 4.6, bottom: 0, top: 2.6, kind: 'window' },
      { offset: 7.65, width: 1.5, bottom: 0.9, top: 2.4, kind: 'window' },
    ],
  },
  {
    id: 'ground-left',
    level: 'ground',
    start: [GROUND_FOOTPRINT.minX + HALF_WALL, INNER_BACK],
    end: [GROUND_FOOTPRINT.minX + HALF_WALL, INNER_FRONT],
    openings: [{ offset: 2.3, width: 2.8, bottom: 0.45, top: 2.6, kind: 'window' }],
  },
  {
    id: 'ground-right',
    level: 'ground',
    start: [GROUND_FOOTPRINT.maxX - HALF_WALL, INNER_BACK],
    end: [GROUND_FOOTPRINT.maxX - HALF_WALL, INNER_FRONT],
    openings: [],
  },
  {
    id: 'ground-partition',
    level: 'ground',
    partition: true,
    start: [GROUND_PARTITION_X, INNER_BACK],
    end: [GROUND_PARTITION_X, INNER_FRONT],
    openings: [{ offset: 3.8, width: 2.6, bottom: 0, top: 2.6, kind: 'passage' }],
  },
  // Garage
  {
    id: 'garage-front',
    level: 'ground',
    start: [GARAGE_FOOTPRINT.minX, FRONT_LINE],
    end: [GARAGE_FOOTPRINT.maxX, FRONT_LINE],
    openings: [{ offset: 2.5, width: 4, bottom: 0, top: 2.5, kind: 'garage' }],
  },
  {
    id: 'garage-right',
    level: 'ground',
    start: [GARAGE_FOOTPRINT.maxX - HALF_WALL, GARAGE_FOOTPRINT.minZ + WALL_THICKNESS],
    end: [GARAGE_FOOTPRINT.maxX - HALF_WALL, INNER_FRONT],
    openings: [{ offset: 2.8, width: 1, bottom: 1.4, top: 2.2, kind: 'window' }],
  },
  {
    id: 'garage-back',
    level: 'ground',
    start: [GARAGE_FOOTPRINT.minX, GARAGE_FOOTPRINT.minZ + HALF_WALL],
    end: [GARAGE_FOOTPRINT.maxX, GARAGE_FOOTPRINT.minZ + HALF_WALL],
    openings: [],
  },
  // Upper floor
  {
    id: 'upper-front',
    level: 'upper',
    start: [UPPER_FOOTPRINT.minX, FRONT_LINE],
    end: [UPPER_FOOTPRINT.maxX, FRONT_LINE],
    openings: [
      { offset: 2.5, width: 3.8, bottom: 0, top: 2.6, kind: 'window' },
      { offset: 7.4, width: 3.6, bottom: 0.5, top: 2.6, kind: 'window' },
    ],
  },
  {
    id: 'upper-back',
    level: 'upper',
    start: [UPPER_FOOTPRINT.minX, BACK_LINE],
    end: [UPPER_FOOTPRINT.maxX, BACK_LINE],
    openings: [
      { offset: 2.5, width: 2.6, bottom: 0.9, top: 2.5, kind: 'window' },
      { offset: 7.6, width: 2.4, bottom: 0.9, top: 2.5, kind: 'window' },
    ],
  },
  {
    id: 'upper-left',
    level: 'upper',
    start: [UPPER_FOOTPRINT.minX + HALF_WALL, INNER_BACK],
    end: [UPPER_FOOTPRINT.minX + HALF_WALL, INNER_FRONT],
    openings: [{ offset: 4.28, width: 3.2, bottom: 0.9, top: 2.5, kind: 'window' }],
  },
  {
    id: 'upper-right',
    level: 'upper',
    start: [UPPER_FOOTPRINT.maxX - HALF_WALL, INNER_BACK],
    end: [UPPER_FOOTPRINT.maxX - HALF_WALL, INNER_FRONT],
    openings: [{ offset: 4.28, width: 1.6, bottom: 1, top: 2.3, kind: 'window' }],
  },
  {
    id: 'upper-partition',
    level: 'upper',
    partition: true,
    start: [UPPER_PARTITION_X, INNER_BACK],
    end: [UPPER_PARTITION_X, INNER_FRONT],
    openings: [{ offset: 7.1, width: 0.9, bottom: 0, top: 2.3, kind: 'passage' }],
  },
]

const COLUMN_INSET = STRUCTURE_INSET

export const GROUND_COLUMNS: [number, number][] = [
  [GROUND_FOOTPRINT.minX + COLUMN_INSET, GROUND_FOOTPRINT.minZ + COLUMN_INSET],
  [GROUND_FOOTPRINT.minX + COLUMN_INSET, GROUND_FOOTPRINT.maxZ - COLUMN_INSET],
  [-2.4, GROUND_FOOTPRINT.maxZ - COLUMN_INSET],
  [GROUND_PARTITION_X, GROUND_FOOTPRINT.minZ + COLUMN_INSET],
  [GROUND_PARTITION_X, GROUND_FOOTPRINT.maxZ - COLUMN_INSET],
  [GROUND_FOOTPRINT.maxX - COLUMN_INSET, GROUND_FOOTPRINT.minZ + COLUMN_INSET],
  [GROUND_FOOTPRINT.maxX - COLUMN_INSET, GROUND_FOOTPRINT.maxZ - COLUMN_INSET],
  [GARAGE_FOOTPRINT.maxX - COLUMN_INSET, GARAGE_FOOTPRINT.minZ + COLUMN_INSET],
  [GARAGE_FOOTPRINT.maxX - COLUMN_INSET, GARAGE_FOOTPRINT.maxZ - COLUMN_INSET],
]

export const UPPER_COLUMNS: [number, number][] = [
  [UPPER_FOOTPRINT.minX + COLUMN_INSET, UPPER_FOOTPRINT.minZ + COLUMN_INSET],
  [UPPER_FOOTPRINT.minX + COLUMN_INSET, UPPER_FOOTPRINT.maxZ - COLUMN_INSET],
  [UPPER_PARTITION_X, UPPER_FOOTPRINT.minZ + COLUMN_INSET],
  [UPPER_PARTITION_X, UPPER_FOOTPRINT.maxZ - COLUMN_INSET],
  [UPPER_FOOTPRINT.maxX - COLUMN_INSET, UPPER_FOOTPRINT.minZ + COLUMN_INSET],
  [UPPER_FOOTPRINT.maxX - COLUMN_INSET, UPPER_FOOTPRINT.maxZ - COLUMN_INSET],
]

/** Balcony slab in front of the upper bedroom, and the concrete canopy over the entrance. */
export const BALCONY_FOOTPRINT: Footprint = { minX: -7, maxX: -2.4, minZ: 4.5, maxZ: 6 }
export const CANOPY_FOOTPRINT: Footprint = { minX: -2.4, maxX: 0.9, minZ: 4.5, maxZ: 6.9 }
/** Timber screen (brise) in front of the upper right window. */
export const SCREEN_SPAN = { minX: -1.7, maxX: 2.7, z: 4.78 }

/** Plot, boundary wall and garden. */
export const PLOT: Footprint = { minX: -13, maxX: 13, minZ: -11, maxZ: 9 }
export const BOUNDARY_WALL_HEIGHT = 1.7
export const PEDESTRIAN_GATE = { minX: -1.7, maxX: -0.3 }
export const VEHICLE_GATE = { minX: 3.1, maxX: 7.7 }
export const POOL: Footprint = { minX: -5.6, maxX: 0.6, minZ: -8.7, maxZ: -5.9 }
export const DECK: Footprint = { minX: -8.4, maxX: 1.6, minZ: -9.6, maxZ: -4.5 }

/** Living room (ground floor, left of the partition). */
export const LIVING_ROOM: Footprint = {
  minX: GROUND_FOOTPRINT.minX + WALL_THICKNESS,
  maxX: GROUND_PARTITION_X - HALF_WALL,
  minZ: INNER_BACK,
  maxZ: INNER_FRONT,
}
