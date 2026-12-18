import type { Ref } from 'react'
import type { Group } from 'three'
import {
  BEAM_HEIGHT,
  COLUMN_SIZE,
  FLOOR_LEVEL,
  PARTITION_X,
  WALL_HEIGHT,
  WALL_LINE_X,
  WALL_LINE_Z,
} from '../../constants/houseLayout.constant'
import { MATERIALS } from '../materials'
import { Block } from './Block'

const BEAM_Y = FLOOR_LEVEL + WALL_HEIGHT + BEAM_HEIGHT / 2
const BEAM_WIDTH = 0.26

const BEAMS: { x: number; z: number; length: number; alongZ: boolean }[] = [
  { x: 0, z: WALL_LINE_Z, length: WALL_LINE_X * 2 + COLUMN_SIZE, alongZ: false },
  { x: 0, z: -WALL_LINE_Z, length: WALL_LINE_X * 2 + COLUMN_SIZE, alongZ: false },
  { x: -WALL_LINE_X, z: 0, length: WALL_LINE_Z * 2, alongZ: true },
  { x: WALL_LINE_X, z: 0, length: WALL_LINE_Z * 2, alongZ: true },
  { x: PARTITION_X, z: 0, length: WALL_LINE_Z * 2, alongZ: true },
]

/** Each child group points its local X along the beam, so scaling X extends it from the middle. */
export function Beams({ ref }: { ref: Ref<Group> }) {
  return (
    <group ref={ref} name="beams">
      {BEAMS.map((beam) => (
        <group key={`${beam.x},${beam.z}`} position={[beam.x, BEAM_Y, beam.z]} rotation={[0, beam.alongZ ? Math.PI / 2 : 0, 0]}>
          <Block size={[beam.length, BEAM_HEIGHT, BEAM_WIDTH]} material={MATERIALS.structure} castShadow />
        </group>
      ))}
    </group>
  )
}
