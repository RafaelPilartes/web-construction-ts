import type { Ref } from 'react'
import type { Group } from 'three'
import {
  BASE_DEPTH,
  BASE_HEIGHT,
  BASE_WIDTH,
  DOOR_CENTER_X,
  HALF_DEPTH,
  HALF_WIDTH,
} from '../../constants/houseLayout.constant'
import type { Vec3Tuple } from '../../types/vec3.type'
import { MATERIALS } from '../materials'
import { useSceneQuality } from '../sceneQualityContext'
import { Block } from './Block'

const BASE_MATERIALS = [
  MATERIALS.baseSide,
  MATERIALS.baseSide,
  MATERIALS.baseTop,
  MATERIALS.baseSide,
  MATERIALS.baseSide,
  MATERIALS.baseSide,
]

const STRING_HEIGHT = 0.32
const STAKE_OFFSET = 1
const CHALK_WIDTH = 0.07

const TREES: { position: Vec3Tuple; scale: number }[] = [
  { position: [7.4, 0, -5.2], scale: 1.15 },
  { position: [8.4, 0, 3.4], scale: 0.9 },
  { position: [2.8, 0, -6.4], scale: 0.8 },
]

function Tree({ position, scale }: { position: Vec3Tuple; scale: number }) {
  const quality = useSceneQuality()
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.5, 0]} material={MATERIALS.trunk} castShadow={quality === 'high'}>
        <cylinderGeometry args={[0.07, 0.1, 1, quality === 'high' ? 8 : 5]} />
      </mesh>
      <mesh position={[0, 1.55, 0]} material={MATERIALS.foliage} castShadow={quality === 'high'}>
        <icosahedronGeometry args={[0.85, quality === 'high' ? 1 : 0]} />
      </mesh>
      {quality === 'high' && (
        <mesh position={[0.35, 1.15, 0.2]} material={MATERIALS.foliageDark} castShadow>
          <icosahedronGeometry args={[0.5, 1]} />
        </mesh>
      )}
    </group>
  )
}

function Stake({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0, z]}>
      <Block size={[0.07, 0.5, 0.07]} position={[0, 0.25, 0]} material={MATERIALS.stake} castShadow />
      <Block size={[0.09, 0.06, 0.09]} position={[0, 0.52, 0]} material={MATERIALS.stakeHead} />
    </group>
  )
}

/** Setting-out marks: chalk outline on the ground, stakes and taut strings on the wall lines. */
function SettingOutMarks({ marksRef }: { marksRef: Ref<Group> }) {
  const stringLengthX = (HALF_WIDTH + STAKE_OFFSET) * 2
  const stringLengthZ = (HALF_DEPTH + STAKE_OFFSET) * 2
  return (
    <group ref={marksRef} name="terrainMarks">
      <Block size={[HALF_WIDTH * 2, 0.02, CHALK_WIDTH]} position={[0, 0.01, HALF_DEPTH]} material={MATERIALS.chalk} />
      <Block size={[HALF_WIDTH * 2, 0.02, CHALK_WIDTH]} position={[0, 0.01, -HALF_DEPTH]} material={MATERIALS.chalk} />
      <Block size={[CHALK_WIDTH, 0.02, HALF_DEPTH * 2]} position={[HALF_WIDTH, 0.01, 0]} material={MATERIALS.chalk} />
      <Block size={[CHALK_WIDTH, 0.02, HALF_DEPTH * 2]} position={[-HALF_WIDTH, 0.01, 0]} material={MATERIALS.chalk} />

      {[HALF_DEPTH, -HALF_DEPTH].map((z) => (
        <group key={`string-x-${z}`}>
          <Block size={[stringLengthX, 0.028, 0.028]} position={[0, STRING_HEIGHT, z]} material={MATERIALS.string} />
          <Stake x={-(HALF_WIDTH + STAKE_OFFSET)} z={z} />
          <Stake x={HALF_WIDTH + STAKE_OFFSET} z={z} />
        </group>
      ))}
      {[HALF_WIDTH, -HALF_WIDTH].map((x) => (
        <group key={`string-z-${x}`}>
          <Block size={[0.028, 0.028, stringLengthZ]} position={[x, STRING_HEIGHT + 0.03, 0]} material={MATERIALS.string} />
          <Stake x={x} z={-(HALF_DEPTH + STAKE_OFFSET)} />
          <Stake x={x} z={HALF_DEPTH + STAKE_OFFSET} />
        </group>
      ))}
    </group>
  )
}

interface TerrainProps {
  marksRef: Ref<Group>
}

export function Terrain({ marksRef }: TerrainProps) {
  const quality = useSceneQuality()
  const trees = quality === 'high' ? TREES : TREES.slice(0, 2)
  const pathStones = [0, 1, 2, 3, 4]

  return (
    <group name="terrain">
      <Block size={[BASE_WIDTH, BASE_HEIGHT, BASE_DEPTH]} position={[0, -BASE_HEIGHT / 2, 0]} material={BASE_MATERIALS} />
      {pathStones.map((index) => (
        <Block
          key={index}
          size={[0.95, 0.03, 0.42]}
          position={[DOOR_CENTER_X + (index % 2 === 0 ? 0 : 0.12), 0.015, HALF_DEPTH + 1.2 + index * 0.72]}
          material={MATERIALS.path}
        />
      ))}
      {trees.map((tree) => (
        <Tree key={tree.position.join(',')} position={tree.position} scale={tree.scale} />
      ))}
      <SettingOutMarks marksRef={marksRef} />
    </group>
  )
}
