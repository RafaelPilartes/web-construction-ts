import { useMemo, type Ref } from 'react'
import type { Group, Material } from 'three'
import {
  FLOOR_LEVEL,
  GARAGE_FOOTPRINT,
  GROUND_FOOTPRINT,
  UPPER_FLOOR_LEVEL,
  UPPER_FOOTPRINT,
  WALL_HEIGHT,
  WALL_THICKNESS,
  WALLS,
} from '../../constants/houseLayout.constant'
import type { Footprint } from '../../types/footprint.interface'
import type { StoreyLevel } from '../../types/storeyLevel.type'
import type { WallDefinition } from '../../types/wallDefinition.interface'
import { MATERIALS } from '../materials'
import { useSceneQuality } from '../sceneQualityContext'
import { buildWallSegments, wallLength, wallRotationY } from '../wallGeometry'
import { Block } from './Block'

const centerOf = (footprint: Footprint): [number, number] => [(footprint.minX + footprint.maxX) / 2, (footprint.minZ + footprint.maxZ) / 2]

const volumeCenter = (wall: WallDefinition): [number, number] => {
  if (wall.id.startsWith('garage')) return centerOf(GARAGE_FOOTPRINT)
  return centerOf(wall.level === 'upper' ? UPPER_FOOTPRINT : GROUND_FOOTPRINT)
}

/**
 * Box faces are +x, -x, +y, -y, +z, -z in the wall's own frame (z is across the wall).
 * Outside faces get the facade render, inside faces the interior plaster.
 */
const faceMaterials = (wall: WallDefinition, rotationY: number): Material[] => {
  if (wall.partition) return Array(6).fill(MATERIALS.interiorWall)
  const midX = (wall.start[0] + wall.end[0]) / 2
  const midZ = (wall.start[1] + wall.end[1]) / 2
  const [centerX, centerZ] = volumeCenter(wall)
  const localZx = Math.sin(rotationY)
  const localZz = Math.cos(rotationY)
  const positiveZIsInside = (centerX - midX) * localZx + (centerZ - midZ) * localZz > 0
  const inside = MATERIALS.interiorWall
  const outside = MATERIALS.render
  return [outside, outside, outside, outside, positiveZIsInside ? inside : outside, positiveZIsInside ? outside : inside]
}

interface WallsProps {
  ref: Ref<Group>
  level: StoreyLevel
}

/** One storey of walls. Each child group sits at the wall start on its floor, so scaling Y raises it. */
export function Walls({ ref, level }: WallsProps) {
  const quality = useSceneQuality()
  const baseY = level === 'upper' ? UPPER_FLOOR_LEVEL : FLOOR_LEVEL
  const walls = useMemo(
    () =>
      WALLS.filter((wall) => wall.level === level).map((wall) => {
        const rotationY = wallRotationY(wall.start, wall.end)
        return {
          ...wall,
          rotationY,
          materials: faceMaterials(wall, rotationY),
          segments: buildWallSegments(wallLength(wall.start, wall.end), WALL_HEIGHT, wall.openings),
        }
      }),
    [level],
  )

  return (
    <group ref={ref} name={level === 'upper' ? 'wallsUpper' : 'wallsGround'}>
      {walls.map((wall) => (
        <group key={wall.id} name={`wall-${wall.id}`} position={[wall.start[0], baseY, wall.start[1]]} rotation={[0, wall.rotationY, 0]}>
          {wall.segments.map((segment) => (
            <Block
              key={`${segment.along}-${segment.bottom}`}
              size={[segment.length, segment.height, WALL_THICKNESS]}
              position={[segment.along, segment.bottom + segment.height / 2, 0]}
              material={wall.materials}
              castShadow={quality === 'high' || !wall.partition}
            />
          ))}
        </group>
      ))}
    </group>
  )
}
