import { useMemo, type Ref } from 'react'
import type { Group } from 'three'
import { FLOOR_LEVEL, FRONT_WALL_Z, GARAGE_FOOTPRINT, WALLS } from '../../constants/houseLayout.constant'
import { MATERIALS } from '../materials'
import { useSceneQuality } from '../sceneQualityContext'
import { Block } from './Block'

/** Sectional garage door in horizontal timber slats. Origin at the bottom of the opening. */
export function Garage({ ref }: { ref: Ref<Group> }) {
  const quality = useSceneQuality()
  const opening = WALLS.find((wall) => wall.id === 'garage-front')?.openings.find((item) => item.kind === 'garage')
  const width = opening?.width ?? 4
  const height = opening?.top ?? 2.5
  const centerX = GARAGE_FOOTPRINT.minX + (opening?.offset ?? 2.5)
  const slatSpacing = quality === 'high' ? 0.14 : 0.25
  const slats = useMemo(() => Array.from({ length: Math.floor(height / slatSpacing) }, (_, index) => index), [height, slatSpacing])
  return (
    <group ref={ref} name="garage" position={[centerX, FLOOR_LEVEL, FRONT_WALL_Z + 0.02]}>
      <Block size={[width, height, 0.04]} position={[0, height / 2, -0.03]} material={MATERIALS.timberDark} />
      {slats.map((index) => (
        <Block key={index} size={[width - 0.04, slatSpacing * 0.7, 0.04]} position={[0, slatSpacing / 2 + index * slatSpacing, 0.01]} material={MATERIALS.timber} receiveShadow={false} />
      ))}
    </group>
  )
}
