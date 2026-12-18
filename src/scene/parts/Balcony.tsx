import type { Ref } from 'react'
import type { Group } from 'three'
import { BALCONY_FOOTPRINT, UPPER_FLOOR_LEVEL } from '../../constants/houseLayout.constant'
import { MATERIALS } from '../materials'
import { Block } from './Block'

const GUARD_HEIGHT = 1.05
const INSET = 0.08

/** Frameless glass guard on the balcony edges, with a slim dark handrail. Origin on the balcony floor. */
export function Balcony({ ref }: { ref: Ref<Group> }) {
  const width = BALCONY_FOOTPRINT.maxX - BALCONY_FOOTPRINT.minX
  const depth = BALCONY_FOOTPRINT.maxZ - BALCONY_FOOTPRINT.minZ
  const frontZ = BALCONY_FOOTPRINT.maxZ - INSET
  const sideX = BALCONY_FOOTPRINT.minX + INSET
  const midX = (BALCONY_FOOTPRINT.minX + BALCONY_FOOTPRINT.maxX) / 2
  const midZ = (BALCONY_FOOTPRINT.minZ + BALCONY_FOOTPRINT.maxZ) / 2
  return (
    <group ref={ref} name="balcony" position={[0, UPPER_FLOOR_LEVEL, 0]}>
      <Block size={[width - INSET, GUARD_HEIGHT, 0.02]} position={[midX + INSET / 2, GUARD_HEIGHT / 2, frontZ]} material={MATERIALS.railingGlass} receiveShadow={false} />
      <Block size={[0.02, GUARD_HEIGHT, depth - INSET]} position={[sideX, GUARD_HEIGHT / 2, midZ + INSET / 2]} material={MATERIALS.railingGlass} receiveShadow={false} />
      <Block size={[width - INSET, 0.04, 0.05]} position={[midX + INSET / 2, GUARD_HEIGHT, frontZ]} material={MATERIALS.frame} receiveShadow={false} />
      <Block size={[0.05, 0.04, depth - INSET]} position={[sideX, GUARD_HEIGHT, midZ + INSET / 2]} material={MATERIALS.frame} receiveShadow={false} />
    </group>
  )
}
