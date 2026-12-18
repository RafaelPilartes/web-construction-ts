import type { Ref } from 'react'
import type { Group } from 'three'
import { COLUMN_SIZE } from '../../constants/houseLayout.constant'
import { MATERIALS } from '../materials'
import { Block } from './Block'

interface ColumnsProps {
  ref: Ref<Group>
  name: string
  positions: [number, number][]
  baseY: number
  height: number
}

/** Each child group has its origin at the column base, so scaling Y grows it upwards. */
export function Columns({ ref, name, positions, baseY, height }: ColumnsProps) {
  return (
    <group ref={ref} name={name}>
      {positions.map(([x, z]) => (
        <group key={`${x},${z}`} position={[x, baseY, z]}>
          <Block size={[COLUMN_SIZE, height, COLUMN_SIZE]} position={[0, height / 2, 0]} material={MATERIALS.concrete} castShadow />
        </group>
      ))}
    </group>
  )
}
