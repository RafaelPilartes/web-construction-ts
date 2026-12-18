import type { Ref } from 'react'
import type { Group } from 'three'
import { WALLS } from '../../constants/houseLayout.constant'
import { MATERIALS } from '../materials'
import { wallLength, wallRotationY } from '../wallGeometry'
import { Block } from './Block'

const FOOTING_WIDTH = 0.6
const FOOTING_DEPTH = 1
/** Footing tops stand slightly proud of the ground, so they read once the slab is down. */
const FOOTING_TOP = 0.14

/** Strip footings under every ground-floor wall. */
export function Foundation({ ref }: { ref: Ref<Group> }) {
  const groundWalls = WALLS.filter((wall) => wall.level === 'ground')
  return (
    <group ref={ref} name="foundation">
      {groundWalls.map((wall) => {
        const length = wallLength(wall.start, wall.end) + FOOTING_WIDTH * 0.5
        const midX = (wall.start[0] + wall.end[0]) / 2
        const midZ = (wall.start[1] + wall.end[1]) / 2
        return (
          <group key={wall.id} position={[midX, FOOTING_TOP - FOOTING_DEPTH / 2, midZ]} rotation={[0, wallRotationY(wall.start, wall.end), 0]}>
            <Block size={[length, FOOTING_DEPTH, FOOTING_WIDTH]} material={MATERIALS.concreteDark} castShadow />
          </group>
        )
      })}
    </group>
  )
}
