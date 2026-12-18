import type { Ref } from 'react'
import type { Group } from 'three'
import {
  GARAGE_FOOTPRINT,
  PARAPET_HEIGHT,
  ROOF_LEVEL,
  SLAB_THICKNESS,
  UPPER_FLOOR_LEVEL,
  UPPER_FOOTPRINT,
} from '../../constants/houseLayout.constant'
import type { Footprint } from '../../types/footprint.interface'
import { MATERIALS } from '../materials'
import { Block } from './Block'
import { FootprintBlock } from './FootprintBlock'

const PARAPET_THICKNESS = 0.2
const COPING = 0.05

type Side = 'front' | 'back' | 'left' | 'right'

function Parapet({ footprint, baseY, sides }: { footprint: Footprint; baseY: number; sides: Side[] }) {
  const width = footprint.maxX - footprint.minX
  const depth = footprint.maxZ - footprint.minZ
  const midX = (footprint.minX + footprint.maxX) / 2
  const midZ = (footprint.minZ + footprint.maxZ) / 2
  const half = PARAPET_THICKNESS / 2
  const runs: Record<Side, { size: [number, number]; position: [number, number] }> = {
    front: { size: [width, PARAPET_THICKNESS], position: [midX, footprint.maxZ - half] },
    back: { size: [width, PARAPET_THICKNESS], position: [midX, footprint.minZ + half] },
    left: { size: [PARAPET_THICKNESS, depth], position: [footprint.minX + half, midZ] },
    right: { size: [PARAPET_THICKNESS, depth], position: [footprint.maxX - half, midZ] },
  }
  return (
    <>
      {sides.map((side) => {
        const run = runs[side]
        return (
          <group key={side}>
            <Block
              size={[run.size[0], PARAPET_HEIGHT, run.size[1]]}
              position={[run.position[0], baseY + PARAPET_HEIGHT / 2, run.position[1]]}
              material={MATERIALS.render}
              castShadow
            />
            <Block
              size={[run.size[0] + 0.02, COPING, run.size[1] + 0.04]}
              position={[run.position[0], baseY + PARAPET_HEIGHT + COPING / 2, run.position[1]]}
              material={MATERIALS.coping}
            />
          </group>
        )
      })}
    </>
  )
}

/** Flat roof slab with its parapet (platibanda) all round. */
export function Roof({ ref }: { ref: Ref<Group> }) {
  return (
    <group ref={ref} name="roof">
      <FootprintBlock footprint={UPPER_FOOTPRINT} bottom={ROOF_LEVEL - SLAB_THICKNESS} top={ROOF_LEVEL} material={MATERIALS.concrete} castShadow />
      <Parapet footprint={UPPER_FOOTPRINT} baseY={ROOF_LEVEL} sides={['front', 'back', 'left', 'right']} />
    </group>
  )
}

/** Low parapet round the garage roof. */
export function GarageParapet({ ref }: { ref: Ref<Group> }) {
  return (
    <group ref={ref} name="garageParapet">
      <Parapet footprint={GARAGE_FOOTPRINT} baseY={UPPER_FLOOR_LEVEL} sides={['front', 'back', 'right']} />
    </group>
  )
}
