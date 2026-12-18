import { useMemo, type Ref } from 'react'
import type { Group } from 'three'
import { SCREEN_SPAN, UPPER_FLOOR_LEVEL, WALL_HEIGHT } from '../../constants/houseLayout.constant'
import { MATERIALS } from '../materials'
import { useSceneQuality } from '../sceneQualityContext'
import { Block } from './Block'

/** Vertical timber slats (brise) shading the upper right window. Each slat grows from its base. */
export function Screen({ ref }: { ref: Ref<Group> }) {
  const quality = useSceneQuality()
  const spacing = quality === 'high' ? 0.17 : 0.3
  const slats = useMemo(() => {
    const count = Math.floor((SCREEN_SPAN.maxX - SCREEN_SPAN.minX) / spacing) + 1
    return Array.from({ length: count }, (_, index) => SCREEN_SPAN.minX + index * spacing)
  }, [spacing])
  return (
    <group ref={ref} name="screen">
      {slats.map((x) => (
        <group key={x} position={[x, UPPER_FLOOR_LEVEL, SCREEN_SPAN.z]}>
          <Block size={[0.05, WALL_HEIGHT, 0.14]} position={[0, WALL_HEIGHT / 2, 0]} material={MATERIALS.timber} castShadow={quality === 'high'} />
        </group>
      ))}
      <Block
        size={[SCREEN_SPAN.maxX - SCREEN_SPAN.minX + 0.1, 0.06, 0.08]}
        position={[(SCREEN_SPAN.minX + SCREEN_SPAN.maxX) / 2, UPPER_FLOOR_LEVEL + WALL_HEIGHT - 0.03, SCREEN_SPAN.z - 0.1]}
        material={MATERIALS.frame}
      />
    </group>
  )
}
