import type { Ref } from 'react'
import type { Group } from 'three'
import {
  BALCONY_FOOTPRINT,
  CANOPY_FOOTPRINT,
  GARAGE_FOOTPRINT,
  SLAB_THICKNESS,
  UPPER_FLOOR_LEVEL,
  UPPER_FOOTPRINT,
} from '../../constants/houseLayout.constant'
import { MATERIALS } from '../materials'
import { FootprintBlock } from './FootprintBlock'

const CANOPY_THICKNESS = 0.36

/** First-floor slab with the cantilevered balcony, the entrance canopy (pala) and the garage roof slab. */
export function UpperSlab({ ref }: { ref: Ref<Group> }) {
  const bottom = UPPER_FLOOR_LEVEL - SLAB_THICKNESS
  return (
    <group ref={ref} name="upperSlab">
      <FootprintBlock footprint={UPPER_FOOTPRINT} bottom={bottom} top={UPPER_FLOOR_LEVEL} material={MATERIALS.concrete} castShadow />
      <FootprintBlock footprint={BALCONY_FOOTPRINT} bottom={bottom} top={UPPER_FLOOR_LEVEL} material={MATERIALS.concrete} castShadow />
      <FootprintBlock
        footprint={CANOPY_FOOTPRINT}
        bottom={UPPER_FLOOR_LEVEL - CANOPY_THICKNESS}
        top={UPPER_FLOOR_LEVEL}
        material={MATERIALS.concrete}
        castShadow
      />
      <FootprintBlock footprint={GARAGE_FOOTPRINT} bottom={bottom} top={UPPER_FLOOR_LEVEL} material={MATERIALS.concrete} castShadow />
    </group>
  )
}
