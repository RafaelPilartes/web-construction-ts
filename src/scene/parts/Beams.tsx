import type { Ref } from 'react'
import type { Group } from 'three'
import { BEAM_DEPTH, BEAM_END_INSET, STRUCTURE_INSET } from '../../constants/houseLayout.constant'
import type { Footprint } from '../../types/footprint.interface'
import { MATERIALS } from '../materials'
import { Block } from './Block'

interface BeamsProps {
  ref: Ref<Group>
  name: string
  footprints: Footprint[]
  /** Extra beams across the footprint, as x positions. */
  crossX?: number[]
  /** Underside of the slab the beams carry. */
  topY: number
}

interface BeamSpan {
  key: string
  x: number
  z: number
  length: number
  alongZ: boolean
}

const WIDTH = 0.26

/** Downstand beams under a slab. Each child points its local X along the beam and scales from the middle. */
export function Beams({ ref, name, footprints, crossX = [], topY }: BeamsProps) {
  const inset = STRUCTURE_INSET
  const spans: BeamSpan[] = footprints.flatMap((footprint, index) => {
    const width = footprint.maxX - footprint.minX - BEAM_END_INSET * 2
    const depth = footprint.maxZ - footprint.minZ - BEAM_END_INSET * 2
    const midX = (footprint.minX + footprint.maxX) / 2
    const midZ = (footprint.minZ + footprint.maxZ) / 2
    return [
      { key: `${index}-front`, x: midX, z: footprint.maxZ - inset, length: width, alongZ: false },
      { key: `${index}-back`, x: midX, z: footprint.minZ + inset, length: width, alongZ: false },
      { key: `${index}-left`, x: footprint.minX + inset, z: midZ, length: depth, alongZ: true },
      { key: `${index}-right`, x: footprint.maxX - inset, z: midZ, length: depth, alongZ: true },
      ...crossX
        .filter((x) => x > footprint.minX && x < footprint.maxX)
        .map((x) => ({ key: `${index}-cross-${x}`, x, z: midZ, length: depth, alongZ: true })),
    ]
  })
  return (
    <group ref={ref} name={name}>
      {spans.map((span) => (
        <group key={span.key} position={[span.x, topY - BEAM_DEPTH / 2, span.z]} rotation={[0, span.alongZ ? Math.PI / 2 : 0, 0]}>
          <Block size={[span.length, BEAM_DEPTH, WIDTH]} material={MATERIALS.concrete} castShadow />
        </group>
      ))}
    </group>
  )
}
