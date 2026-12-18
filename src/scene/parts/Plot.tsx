import type { Ref } from 'react'
import type { Group } from 'three'
import { GARAGE_FOOTPRINT, GROUND_FOOTPRINT, PLOT, UPPER_FOOTPRINT } from '../../constants/houseLayout.constant'
import { MATERIALS } from '../materials'
import { Block } from './Block'
import { FootprintBlock } from './FootprintBlock'

const STRING_HEIGHT = 0.4
const STAKE_OFFSET = 1.2
const CHALK_WIDTH = 0.08

function Stake({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0, z]}>
      <Block size={[0.08, 0.6, 0.08]} position={[0, 0.3, 0]} material={MATERIALS.stake} castShadow />
      <Block size={[0.11, 0.07, 0.11]} position={[0, 0.63, 0]} material={MATERIALS.stakeHead} />
    </group>
  )
}

/** Chalk outline of the house and garage on the ground, with stakes and taut strings on the outer lines. */
function SettingOutMarks({ marksRef }: { marksRef: Ref<Group> }) {
  const outlines = [GROUND_FOOTPRINT, GARAGE_FOOTPRINT]
  const minX = UPPER_FOOTPRINT.minX
  const maxX = GARAGE_FOOTPRINT.maxX
  const minZ = GROUND_FOOTPRINT.minZ
  const maxZ = GROUND_FOOTPRINT.maxZ
  const lengthX = maxX - minX + STAKE_OFFSET * 2
  const lengthZ = maxZ - minZ + STAKE_OFFSET * 2
  const centerX = (minX + maxX) / 2
  const centerZ = (minZ + maxZ) / 2

  return (
    <group ref={marksRef} name="terrainMarks">
      {outlines.map((outline) => {
        const width = outline.maxX - outline.minX
        const depth = outline.maxZ - outline.minZ
        const midX = (outline.minX + outline.maxX) / 2
        const midZ = (outline.minZ + outline.maxZ) / 2
        return (
          <group key={outline.minX}>
            <Block size={[width, 0.02, CHALK_WIDTH]} position={[midX, 0.02, outline.maxZ]} material={MATERIALS.chalk} />
            <Block size={[width, 0.02, CHALK_WIDTH]} position={[midX, 0.02, outline.minZ]} material={MATERIALS.chalk} />
            <Block size={[CHALK_WIDTH, 0.02, depth]} position={[outline.maxX, 0.02, midZ]} material={MATERIALS.chalk} />
            <Block size={[CHALK_WIDTH, 0.02, depth]} position={[outline.minX, 0.02, midZ]} material={MATERIALS.chalk} />
          </group>
        )
      })}
      {[maxZ, minZ].map((z) => (
        <group key={`x-${z}`}>
          <Block size={[lengthX, 0.03, 0.03]} position={[centerX, STRING_HEIGHT, z]} material={MATERIALS.string} />
          <Stake x={minX - STAKE_OFFSET} z={z} />
          <Stake x={maxX + STAKE_OFFSET} z={z} />
        </group>
      ))}
      {[minX, maxX].map((x) => (
        <group key={`z-${x}`}>
          <Block size={[0.03, 0.03, lengthZ]} position={[x, STRING_HEIGHT + 0.04, centerZ]} material={MATERIALS.string} />
          <Stake x={x} z={minZ - STAKE_OFFSET} />
          <Stake x={x} z={maxZ + STAKE_OFFSET} />
        </group>
      ))}
    </group>
  )
}

/** The bare plot: cleared laterite earth, then the setting-out marks on it. */
export function Plot({ marksRef }: { marksRef: Ref<Group> }) {
  return (
    <group name="plot">
      <FootprintBlock footprint={PLOT} bottom={-0.02} top={0.01} material={MATERIALS.earth} />
      <SettingOutMarks marksRef={marksRef} />
    </group>
  )
}
