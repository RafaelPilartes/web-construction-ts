import type { WallDefinition } from '../types/wallDefinition.interface'

/** All measurements in metres. The house faces +z; ground level is y = 0. */
export const FLOOR_LEVEL = 0.35
export const WALL_HEIGHT = 2.6
export const BEAM_HEIGHT = 0.3
export const STOREY_HEIGHT = WALL_HEIGHT + BEAM_HEIGHT
export const WALL_THICKNESS = 0.2
export const COLUMN_SIZE = 0.3

/** Outer faces of the house. */
export const HALF_WIDTH = 5
export const HALF_DEPTH = 3.5

/** Wall centre lines. */
export const WALL_LINE_X = HALF_WIDTH - WALL_THICKNESS / 2
export const WALL_LINE_Z = HALF_DEPTH - WALL_THICKNESS / 2

export const PARTITION_X = 1.6

export const DOOR_CENTER_X = -1
export const DOOR_WIDTH = 1
export const DOOR_HEIGHT = 2.2

export const WINDOW_SILL = 0.9
export const WINDOW_HEAD = 2.2

export const WALLS: WallDefinition[] = [
  {
    id: 'front',
    start: [-HALF_WIDTH, WALL_LINE_Z],
    end: [HALF_WIDTH, WALL_LINE_Z],
    openings: [
      { offset: 1.6, width: 1.4, bottom: WINDOW_SILL, top: WINDOW_HEAD, kind: 'window' },
      { offset: DOOR_CENTER_X + HALF_WIDTH, width: DOOR_WIDTH, bottom: 0, top: DOOR_HEIGHT, kind: 'door' },
      { offset: 8, width: 2, bottom: WINDOW_SILL, top: WINDOW_HEAD, kind: 'window' },
    ],
  },
  {
    id: 'back',
    start: [-HALF_WIDTH, -WALL_LINE_Z],
    end: [HALF_WIDTH, -WALL_LINE_Z],
    openings: [
      { offset: 3, width: 2.6, bottom: 0.75, top: WINDOW_HEAD, kind: 'window' },
      { offset: 8.2, width: 1.2, bottom: WINDOW_SILL, top: WINDOW_HEAD, kind: 'window' },
    ],
  },
  {
    id: 'left',
    start: [-WALL_LINE_X, -WALL_LINE_Z + WALL_THICKNESS / 2],
    end: [-WALL_LINE_X, WALL_LINE_Z - WALL_THICKNESS / 2],
    openings: [{ offset: 3.5, width: 1.6, bottom: WINDOW_SILL, top: WINDOW_HEAD, kind: 'window' }],
  },
  {
    id: 'right',
    start: [WALL_LINE_X, -WALL_LINE_Z + WALL_THICKNESS / 2],
    end: [WALL_LINE_X, WALL_LINE_Z - WALL_THICKNESS / 2],
    openings: [{ offset: 3.3, width: 1.2, bottom: WINDOW_SILL, top: WINDOW_HEAD, kind: 'window' }],
  },
  {
    id: 'partition',
    start: [PARTITION_X, -WALL_LINE_Z + WALL_THICKNESS / 2],
    end: [PARTITION_X, WALL_LINE_Z - WALL_THICKNESS / 2],
    openings: [{ offset: 1.2, width: 0.9, bottom: 0, top: 2.1, kind: 'passage' }],
  },
]

export const COLUMN_POSITIONS: [number, number][] = [
  [-WALL_LINE_X, -WALL_LINE_Z],
  [-WALL_LINE_X, WALL_LINE_Z],
  [WALL_LINE_X, -WALL_LINE_Z],
  [WALL_LINE_X, WALL_LINE_Z],
  [PARTITION_X, -WALL_LINE_Z],
  [PARTITION_X, WALL_LINE_Z],
]

export const ROOF_OVERHANG = 0.55
export const ROOF_RISE = 1.5
export const ROOF_THICKNESS = 0.16

/** Model base (the "board" the maquette sits on). */
export const BASE_WIDTH = 20
export const BASE_DEPTH = 15
export const BASE_HEIGHT = 0.6
