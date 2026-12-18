import type { Ref } from 'react'
import type { Group } from 'three'
import {
  DOOR_CENTER_X,
  DOOR_HEIGHT,
  DOOR_WIDTH,
  FLOOR_LEVEL,
  WALL_LINE_Z,
  WALL_THICKNESS,
} from '../../constants/houseLayout.constant'
import { MATERIALS } from '../materials'
import { Block } from './Block'

const FRAME = 0.07
const LEAF_WIDTH = DOOR_WIDTH - FRAME * 2
const LEAF_HEIGHT = DOOR_HEIGHT - FRAME - 0.06
const LEAF_THICKNESS = 0.05

interface DoorProps {
  ref: Ref<Group>
  leafRef: Ref<Group>
}

/**
 * Front door. The group origin is at the bottom centre of the opening, so it can scale up from the floor.
 * The leaf hangs on a hinge at the left jamb and swings inwards (towards -z).
 */
export function Door({ ref, leafRef }: DoorProps) {
  return (
    <group ref={ref} name="door" position={[DOOR_CENTER_X, FLOOR_LEVEL, WALL_LINE_Z]}>
      <Block size={[FRAME, DOOR_HEIGHT, WALL_THICKNESS + 0.02]} position={[-DOOR_WIDTH / 2 + FRAME / 2, DOOR_HEIGHT / 2, 0]} material={MATERIALS.frame} />
      <Block size={[FRAME, DOOR_HEIGHT, WALL_THICKNESS + 0.02]} position={[DOOR_WIDTH / 2 - FRAME / 2, DOOR_HEIGHT / 2, 0]} material={MATERIALS.frame} />
      <Block size={[DOOR_WIDTH, FRAME, WALL_THICKNESS + 0.02]} position={[0, DOOR_HEIGHT - FRAME / 2, 0]} material={MATERIALS.frame} />
      {/* The soleira itself: a stone threshold that runs past the jambs. */}
      <Block size={[DOOR_WIDTH + 0.3, 0.05, WALL_THICKNESS + 0.22]} position={[0, 0.025, 0.08]} material={MATERIALS.roof} />

      <group ref={leafRef} name="doorLeaf" position={[-DOOR_WIDTH / 2 + FRAME, 0, 0]}>
        <Block size={[LEAF_WIDTH, LEAF_HEIGHT, LEAF_THICKNESS]} position={[LEAF_WIDTH / 2, LEAF_HEIGHT / 2 + 0.05, 0]} material={MATERIALS.door} castShadow />
        <Block size={[0.03, 0.32, 0.05]} position={[LEAF_WIDTH - 0.1, 1.05, LEAF_THICKNESS]} material={MATERIALS.frame} />
      </group>
    </group>
  )
}
