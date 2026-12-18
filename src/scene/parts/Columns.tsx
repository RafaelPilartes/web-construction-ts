import type { Ref } from 'react'
import type { Group } from 'three'
import { COLUMN_POSITIONS, COLUMN_SIZE, FLOOR_LEVEL, STOREY_HEIGHT } from '../../constants/houseLayout.constant'
import { MATERIALS } from '../materials'
import { Block } from './Block'

/** Each child group has its origin at the column base, so scaling Y grows it upwards. */
export function Columns({ ref }: { ref: Ref<Group> }) {
  return (
    <group ref={ref} name="columns">
      {COLUMN_POSITIONS.map(([x, z]) => (
        <group key={`${x},${z}`} position={[x, FLOOR_LEVEL, z]}>
          <Block
            size={[COLUMN_SIZE, STOREY_HEIGHT, COLUMN_SIZE]}
            position={[0, STOREY_HEIGHT / 2, 0]}
            material={MATERIALS.structure}
            castShadow
          />
        </group>
      ))}
    </group>
  )
}
