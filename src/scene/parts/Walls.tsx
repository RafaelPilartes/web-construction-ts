import { useMemo, type Ref } from 'react'
import type { Group } from 'three'
import { FLOOR_LEVEL, WALL_HEIGHT, WALL_THICKNESS, WALLS } from '../../constants/houseLayout.constant'
import { MATERIALS } from '../materials'
import { useSceneQuality } from '../sceneQualityContext'
import { buildWallSegments, wallLength, wallRotationY } from '../wallGeometry'
import { Block } from './Block'

/** Each child group sits at the wall start on the floor, so scaling Y raises the wall from the slab. */
export function Walls({ ref }: { ref: Ref<Group> }) {
  const quality = useSceneQuality()
  const walls = useMemo(
    () =>
      WALLS.map((wall) => ({
        ...wall,
        rotationY: wallRotationY(wall.start, wall.end),
        segments: buildWallSegments(wallLength(wall.start, wall.end), WALL_HEIGHT, wall.openings),
      })),
    [],
  )

  return (
    <group ref={ref} name="walls">
      {walls.map((wall) => (
        <group key={wall.id} name={`wall-${wall.id}`} position={[wall.start[0], FLOOR_LEVEL, wall.start[1]]} rotation={[0, wall.rotationY, 0]}>
          {wall.segments.map((segment) => (
            <Block
              key={`${segment.along}-${segment.bottom}`}
              size={[segment.length, segment.height, WALL_THICKNESS]}
              position={[segment.along, segment.bottom + segment.height / 2, 0]}
              material={MATERIALS.wall}
              castShadow={quality === 'high' || wall.id !== 'partition'}
            />
          ))}
        </group>
      ))}
    </group>
  )
}
