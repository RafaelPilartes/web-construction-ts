import { useMemo, type Ref } from 'react'
import type { Group } from 'three'
import { FLOOR_LEVEL, WALL_THICKNESS, WALLS } from '../../constants/houseLayout.constant'
import { MATERIALS } from '../materials'
import { useSceneQuality } from '../sceneQualityContext'
import { wallLength, wallRotationY } from '../wallGeometry'
import { Block } from './Block'

const PROFILE = 0.06
const FRAME_DEPTH = WALL_THICKNESS * 0.6

interface WindowPlacement {
  key: string
  x: number
  z: number
  y: number
  rotationY: number
  width: number
  height: number
}

function WindowUnit({ width, height }: { width: number; height: number }) {
  const quality = useSceneQuality()
  const hasMullion = width > 1.3
  return (
    <>
      <Block size={[width, PROFILE, FRAME_DEPTH]} position={[0, height / 2 - PROFILE / 2, 0]} material={MATERIALS.frame} />
      <Block size={[width, PROFILE, FRAME_DEPTH]} position={[0, -height / 2 + PROFILE / 2, 0]} material={MATERIALS.frame} />
      <Block size={[PROFILE, height, FRAME_DEPTH]} position={[-width / 2 + PROFILE / 2, 0, 0]} material={MATERIALS.frame} />
      <Block size={[PROFILE, height, FRAME_DEPTH]} position={[width / 2 - PROFILE / 2, 0, 0]} material={MATERIALS.frame} />
      {hasMullion && <Block size={[PROFILE * 0.8, height, FRAME_DEPTH]} material={MATERIALS.frame} />}
      {quality === 'high' && (
        <Block size={[width + 0.12, 0.05, WALL_THICKNESS + 0.12]} position={[0, -height / 2 - 0.025, 0.02]} material={MATERIALS.slab} />
      )}
      <Block size={[width - PROFILE, height - PROFILE, 0.02]} material={MATERIALS.glass} receiveShadow={false} />
    </>
  )
}

/** Each child group is centred on its opening, so a uniform scale makes the window "pop" into place. */
export function Windows({ ref }: { ref: Ref<Group> }) {
  const placements = useMemo<WindowPlacement[]>(
    () =>
      WALLS.flatMap((wall) => {
        const length = wallLength(wall.start, wall.end)
        const directionX = (wall.end[0] - wall.start[0]) / length
        const directionZ = (wall.end[1] - wall.start[1]) / length
        return wall.openings
          .filter((opening) => opening.kind === 'window')
          .map((opening) => ({
            key: `${wall.id}-${opening.offset}`,
            x: wall.start[0] + directionX * opening.offset,
            z: wall.start[1] + directionZ * opening.offset,
            y: FLOOR_LEVEL + (opening.bottom + opening.top) / 2,
            rotationY: wallRotationY(wall.start, wall.end),
            width: opening.width,
            height: opening.top - opening.bottom,
          }))
      }),
    [],
  )

  return (
    <group ref={ref} name="windows">
      {placements.map((placement) => (
        <group key={placement.key} position={[placement.x, placement.y, placement.z]} rotation={[0, placement.rotationY, 0]}>
          <WindowUnit width={placement.width} height={placement.height} />
        </group>
      ))}
    </group>
  )
}
