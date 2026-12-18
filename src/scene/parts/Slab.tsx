import type { Ref } from 'react'
import type { Group } from 'three'
import { DOOR_CENTER_X, FLOOR_LEVEL, HALF_DEPTH, HALF_WIDTH } from '../../constants/houseLayout.constant'
import { MATERIALS } from '../materials'
import { Block } from './Block'

const SLAB_THICKNESS = 0.23
const SLAB_MARGIN = 0.12
const STEP_HEIGHT = FLOOR_LEVEL / 2

export function Slab({ ref }: { ref: Ref<Group> }) {
  return (
    <group ref={ref} name="slab">
      <Block
        size={[(HALF_WIDTH + SLAB_MARGIN) * 2, SLAB_THICKNESS, (HALF_DEPTH + SLAB_MARGIN) * 2]}
        position={[0, FLOOR_LEVEL - SLAB_THICKNESS / 2, 0]}
        material={MATERIALS.slab}
        castShadow
      />
      <Block
        size={[1.7, STEP_HEIGHT, 0.5]}
        position={[DOOR_CENTER_X, STEP_HEIGHT / 2, HALF_DEPTH + SLAB_MARGIN + 0.25]}
        material={MATERIALS.slab}
        castShadow
      />
    </group>
  )
}
