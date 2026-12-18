import type { Ref } from 'react'
import type { Group } from 'three'
import { PARTITION_X, WALL_LINE_X, WALL_LINE_Z } from '../../constants/houseLayout.constant'
import { MATERIALS } from '../materials'
import { Block } from './Block'

const FOOTING_WIDTH = 0.55
const FOOTING_DEPTH = 0.9
/** The footing tops stand slightly proud of the ground so they read once the slab is down. */
const FOOTING_TOP = 0.12
const FOOTING_CENTER_Y = FOOTING_TOP - FOOTING_DEPTH / 2

export function Foundation({ ref }: { ref: Ref<Group> }) {
  const lengthX = WALL_LINE_X * 2 + FOOTING_WIDTH
  const lengthZ = WALL_LINE_Z * 2 - FOOTING_WIDTH
  return (
    <group ref={ref} name="foundation">
      <Block size={[lengthX, FOOTING_DEPTH, FOOTING_WIDTH]} position={[0, FOOTING_CENTER_Y, WALL_LINE_Z]} material={MATERIALS.foundation} castShadow />
      <Block size={[lengthX, FOOTING_DEPTH, FOOTING_WIDTH]} position={[0, FOOTING_CENTER_Y, -WALL_LINE_Z]} material={MATERIALS.foundation} castShadow />
      <Block size={[FOOTING_WIDTH, FOOTING_DEPTH, lengthZ]} position={[WALL_LINE_X, FOOTING_CENTER_Y, 0]} material={MATERIALS.foundation} castShadow />
      <Block size={[FOOTING_WIDTH, FOOTING_DEPTH, lengthZ]} position={[-WALL_LINE_X, FOOTING_CENTER_Y, 0]} material={MATERIALS.foundation} castShadow />
      <Block size={[FOOTING_WIDTH, FOOTING_DEPTH, lengthZ]} position={[PARTITION_X, FOOTING_CENTER_Y, 0]} material={MATERIALS.foundation} castShadow />
    </group>
  )
}
