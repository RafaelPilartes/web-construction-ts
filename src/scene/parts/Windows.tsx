import { useMemo, type Ref } from 'react'
import type { Group } from 'three'
import { FLOOR_LEVEL, UPPER_FLOOR_LEVEL, WALL_THICKNESS, WALLS } from '../../constants/houseLayout.constant'
import { MATERIALS } from '../materials'
import type { StoreyLevel } from '../../types/storeyLevel.type'
import { wallLength, wallRotationY } from '../wallGeometry'
import { Block } from './Block'

const PROFILE = 0.05
const FRAME_DEPTH = 0.09

interface WindowPlacement {
  key: string
  x: number
  y: number
  z: number
  rotationY: number
  width: number
  height: number
  hasSill: boolean
}

function WindowUnit({ width, height, hasSill }: { width: number; height: number; hasSill: boolean }) {
  const mullions = Math.max(0, Math.round(width / 1.3) - 1)
  const mullionXs = Array.from({ length: mullions }, (_, index) => -width / 2 + ((index + 1) * width) / (mullions + 1))
  return (
    <>
      <Block size={[width, PROFILE, FRAME_DEPTH]} position={[0, height / 2 - PROFILE / 2, 0]} material={MATERIALS.frame} receiveShadow={false} />
      <Block size={[width, PROFILE, FRAME_DEPTH]} position={[0, -height / 2 + PROFILE / 2, 0]} material={MATERIALS.frame} receiveShadow={false} />
      <Block size={[PROFILE, height, FRAME_DEPTH]} position={[-width / 2 + PROFILE / 2, 0, 0]} material={MATERIALS.frame} receiveShadow={false} />
      <Block size={[PROFILE, height, FRAME_DEPTH]} position={[width / 2 - PROFILE / 2, 0, 0]} material={MATERIALS.frame} receiveShadow={false} />
      {mullionXs.map((x) => (
        <Block key={x} size={[PROFILE * 0.8, height, FRAME_DEPTH]} position={[x, 0, 0]} material={MATERIALS.frame} receiveShadow={false} />
      ))}
      {hasSill && (
        <Block size={[width + 0.1, 0.04, WALL_THICKNESS + 0.08]} position={[0, -height / 2 - 0.02, 0]} material={MATERIALS.coping} />
      )}
      <Block size={[width - PROFILE, height - PROFILE, 0.015]} material={MATERIALS.glass} receiveShadow={false} />
    </>
  )
}

/** One storey of glazing. Each child is centred on its opening, so a uniform scale pops it into place. */
export function Windows({ ref, level }: { ref: Ref<Group>; level: StoreyLevel }) {
  const placements = useMemo<WindowPlacement[]>(
    () =>
      WALLS.filter((wall) => wall.level === level).flatMap((wall) => {
        const length = wallLength(wall.start, wall.end)
        const directionX = (wall.end[0] - wall.start[0]) / length
        const directionZ = (wall.end[1] - wall.start[1]) / length
        const baseY = wall.level === 'upper' ? UPPER_FLOOR_LEVEL : FLOOR_LEVEL
        return wall.openings
          .filter((opening) => opening.kind === 'window')
          .map((opening) => ({
            key: `${wall.id}-${opening.offset}`,
            x: wall.start[0] + directionX * opening.offset,
            y: baseY + (opening.bottom + opening.top) / 2,
            z: wall.start[1] + directionZ * opening.offset,
            rotationY: wallRotationY(wall.start, wall.end),
            width: opening.width,
            height: opening.top - opening.bottom,
            hasSill: opening.bottom > 0.3,
          }))
      }),
    [level],
  )

  return (
    <group ref={ref} name={level === 'upper' ? 'windowsUpper' : 'windowsGround'}>
      {placements.map((placement) => (
        <group key={placement.key} position={[placement.x, placement.y, placement.z]} rotation={[0, placement.rotationY, 0]}>
          <WindowUnit width={placement.width} height={placement.height} hasSill={placement.hasSill} />
        </group>
      ))}
    </group>
  )
}
