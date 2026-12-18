import type { Ref } from 'react'
import type { Group } from 'three'
import { BOUNDARY_WALL_HEIGHT, PEDESTRIAN_GATE, PLOT, VEHICLE_GATE } from '../../constants/houseLayout.constant'
import { MATERIALS } from '../materials'
import { useSceneQuality } from '../sceneQualityContext'
import { Block } from './Block'

const THICKNESS = 0.2
const COPING = 0.06

interface WallRun {
  key: string
  x: number
  z: number
  length: number
  alongZ: boolean
}

const FRONT_Z = PLOT.maxZ
const RUNS: WallRun[] = [
  { key: 'front-left', x: (PLOT.minX + PEDESTRIAN_GATE.minX) / 2, z: FRONT_Z, length: PEDESTRIAN_GATE.minX - PLOT.minX, alongZ: false },
  { key: 'front-middle', x: (PEDESTRIAN_GATE.maxX + VEHICLE_GATE.minX) / 2, z: FRONT_Z, length: VEHICLE_GATE.minX - PEDESTRIAN_GATE.maxX, alongZ: false },
  { key: 'front-right', x: (VEHICLE_GATE.maxX + PLOT.maxX) / 2, z: FRONT_Z, length: PLOT.maxX - VEHICLE_GATE.maxX, alongZ: false },
  { key: 'left', x: PLOT.minX, z: (PLOT.minZ + PLOT.maxZ) / 2, length: PLOT.maxZ - PLOT.minZ, alongZ: true },
  { key: 'right', x: PLOT.maxX, z: (PLOT.minZ + PLOT.maxZ) / 2, length: PLOT.maxZ - PLOT.minZ, alongZ: true },
  { key: 'back', x: 0, z: PLOT.minZ, length: PLOT.maxX - PLOT.minX, alongZ: false },
]

/** Rendered boundary wall with a stone coping. Each run's origin is on the ground, so it can rise. */
export function BoundaryWall({ ref }: { ref: Ref<Group> }) {
  return (
    <group ref={ref} name="boundaryWall">
      {RUNS.map((run) => (
        <group key={run.key} position={[run.x, 0, run.z]} rotation={[0, run.alongZ ? Math.PI / 2 : 0, 0]}>
          <Block size={[run.length, BOUNDARY_WALL_HEIGHT, THICKNESS]} position={[0, BOUNDARY_WALL_HEIGHT / 2, 0]} material={MATERIALS.render} castShadow />
          <Block size={[run.length + 0.04, COPING, THICKNESS + 0.08]} position={[0, BOUNDARY_WALL_HEIGHT + COPING / 2, 0]} material={MATERIALS.coping} />
        </group>
      ))}
    </group>
  )
}

function SlattedLeaf({ minX, maxX, height }: { minX: number; maxX: number; height: number }) {
  const quality = useSceneQuality()
  const spacing = quality === 'high' ? 0.16 : 0.28
  const count = Math.floor(height / spacing)
  const width = maxX - minX
  return (
    <group position={[(minX + maxX) / 2, 0, FRONT_Z]}>
      <Block size={[width, 0.06, 0.06]} position={[0, 0.12, 0]} material={MATERIALS.frame} />
      {Array.from({ length: count }, (_, index) => (
        <Block key={index} size={[width - 0.08, spacing * 0.6, 0.05]} position={[0, 0.2 + index * spacing, 0]} material={MATERIALS.timber} receiveShadow={false} />
      ))}
    </group>
  )
}

/** Timber-slatted vehicle and pedestrian gates. */
export function Gate({ ref }: { ref: Ref<Group> }) {
  return (
    <group ref={ref} name="gate">
      <SlattedLeaf minX={VEHICLE_GATE.minX} maxX={VEHICLE_GATE.maxX} height={BOUNDARY_WALL_HEIGHT - 0.1} />
      <SlattedLeaf minX={PEDESTRIAN_GATE.minX} maxX={PEDESTRIAN_GATE.maxX} height={BOUNDARY_WALL_HEIGHT - 0.1} />
    </group>
  )
}
