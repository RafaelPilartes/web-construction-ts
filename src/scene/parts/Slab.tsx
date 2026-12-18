import type { Ref } from 'react'
import type { Group } from 'three'
import {
  DOOR_CENTER_X,
  FLOOR_LEVEL,
  GARAGE_FOOTPRINT,
  GROUND_FOOTPRINT,
  SLAB_THICKNESS,
} from '../../constants/houseLayout.constant'
import { MATERIALS } from '../materials'
import { Block } from './Block'
import { FootprintBlock } from './FootprintBlock'

const MARGIN = 0.1

/** Ground-floor slab (house and garage) and the two entrance steps. */
export function Slab({ ref }: { ref: Ref<Group> }) {
  const grow = (footprint: typeof GROUND_FOOTPRINT) => ({
    minX: footprint.minX - MARGIN,
    maxX: footprint.maxX + MARGIN,
    minZ: footprint.minZ - MARGIN,
    maxZ: footprint.maxZ + MARGIN,
  })
  return (
    <group ref={ref} name="slab">
      <FootprintBlock footprint={grow(GROUND_FOOTPRINT)} bottom={FLOOR_LEVEL - SLAB_THICKNESS} top={FLOOR_LEVEL} material={MATERIALS.concrete} castShadow />
      <FootprintBlock footprint={grow(GARAGE_FOOTPRINT)} bottom={FLOOR_LEVEL - SLAB_THICKNESS - 0.15} top={FLOOR_LEVEL - 0.15} material={MATERIALS.concrete} castShadow />
      <Block size={[2.2, FLOOR_LEVEL / 2, 0.9]} position={[DOOR_CENTER_X, FLOOR_LEVEL / 4, GROUND_FOOTPRINT.maxZ + 0.55]} material={MATERIALS.concrete} castShadow />
      <Block size={[2.8, 0.06, 1.6]} position={[DOOR_CENTER_X, 0.03, GROUND_FOOTPRINT.maxZ + 1.6]} material={MATERIALS.concrete} />
    </group>
  )
}
