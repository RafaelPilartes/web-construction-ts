import { useMemo, type Ref } from 'react'
import type { Group } from 'three'
import {
  DECK,
  DOOR_CENTER_X,
  GARAGE_FOOTPRINT,
  PEDESTRIAN_GATE,
  PLOT,
  POOL,
  VEHICLE_GATE,
} from '../../constants/houseLayout.constant'
import { SCENE_COLORS } from '../../constants/sceneColors.constant'
import { registerLight } from '../lightRegistry'
import { MATERIALS } from '../materials'
import { useSceneQuality } from '../sceneQualityContext'
import { Block } from './Block'
import { FootprintBlock } from './FootprintBlock'
import { Palm, Shrub, Tree } from './Vegetation'

const LAWN_TOP = 0.05
const DECK_TOP = 0.18
const WATER_TOP = 0.1

/** Lawn over the whole plot. Its origin is on the ground so it can grow upwards. */
export function Lawn({ ref }: { ref: Ref<Group> }) {
  return (
    <group ref={ref} name="lawn">
      <FootprintBlock footprint={PLOT} bottom={0} top={LAWN_TOP} material={MATERIALS.lawn} />
    </group>
  )
}

function Lounger({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, DECK_TOP, z]}>
      <Block size={[0.7, 0.28, 1.9]} position={[0, 0.14, 0]} material={MATERIALS.linen} castShadow />
      <Block size={[0.7, 0.5, 0.12]} position={[0, 0.4, -0.85]} rotation={[0.5, 0, 0]} material={MATERIALS.linen} />
    </group>
  )
}

/** Timber deck around the pool, the water and the pool light. */
export function Pool({ ref }: { ref: Ref<Group> }) {
  const poolLightRef = useMemo(() => registerLight('pool', 6), [])
  const deckPieces = [
    { minX: DECK.minX, maxX: DECK.maxX, minZ: POOL.maxZ, maxZ: DECK.maxZ },
    { minX: DECK.minX, maxX: DECK.maxX, minZ: DECK.minZ, maxZ: POOL.minZ },
    { minX: DECK.minX, maxX: POOL.minX, minZ: POOL.minZ, maxZ: POOL.maxZ },
    { minX: POOL.maxX, maxX: DECK.maxX, minZ: POOL.minZ, maxZ: POOL.maxZ },
  ]
  return (
    <group ref={ref} name="pool">
      {deckPieces.map((piece) => (
        <FootprintBlock key={`${piece.minX},${piece.minZ}`} footprint={piece} bottom={0} top={DECK_TOP} material={MATERIALS.timber} />
      ))}
      <FootprintBlock footprint={POOL} bottom={-0.6} top={WATER_TOP} material={MATERIALS.water} />
      <FootprintBlock
        footprint={{ minX: POOL.minX - 0.25, maxX: POOL.maxX + 0.25, minZ: POOL.maxZ, maxZ: POOL.maxZ + 0.25 }}
        bottom={DECK_TOP - 0.02}
        top={DECK_TOP + 0.03}
        material={MATERIALS.coping}
      />
      <Lounger x={-7.6} z={-7.6} />
      <Lounger x={-6.6} z={-7.6} />
      <pointLight
        ref={poolLightRef}
        position={[(POOL.minX + POOL.maxX) / 2, 0.6, (POOL.minZ + POOL.maxZ) / 2]}
        color={SCENE_COLORS.poolLight}
        distance={9}
        decay={1.6}
      />
    </group>
  )
}

/** Driveway, entrance path, hedges, palms and trees. Every child grows in on its own. */
export function Garden({ ref }: { ref: Ref<Group> }) {
  const quality = useSceneQuality()
  const hedgeLeft = useMemo(() => Array.from({ length: 8 }, (_, index) => -11.8 + index * 1.25), [])
  const pathStones = useMemo(() => Array.from({ length: 4 }, (_, index) => 7.2 + index * 0.5), [])
  return (
    <group ref={ref} name="garden">
      <group>
        <FootprintBlock
          footprint={{ minX: VEHICLE_GATE.minX, maxX: VEHICLE_GATE.maxX, minZ: GARAGE_FOOTPRINT.maxZ, maxZ: PLOT.maxZ }}
          bottom={0}
          top={0.07}
          material={MATERIALS.paving}
        />
      </group>
      <group>
        {pathStones.map((z) => (
          <Block key={z} size={[1.15, 0.05, 0.38]} position={[DOOR_CENTER_X, 0.08, z]} material={MATERIALS.paving} />
        ))}
        <Block size={[PEDESTRIAN_GATE.maxX - PEDESTRIAN_GATE.minX, 0.05, 0.6]} position={[DOOR_CENTER_X, 0.08, PLOT.maxZ - 0.3]} material={MATERIALS.paving} />
      </group>
      {hedgeLeft.map((x) => (
        <Shrub key={x} position={[x, LAWN_TOP, PLOT.maxZ - 0.7]} scale={1.1} />
      ))}
      {quality === 'high' && [9.2, 10.4, 11.6].map((x) => <Shrub key={x} position={[x, LAWN_TOP, PLOT.maxZ - 0.7]} scale={1.1} />)}
      <Shrub position={[-2.2, LAWN_TOP, 7.6]} scale={0.8} />
      <Shrub position={[0.4, LAWN_TOP, 7.8]} scale={0.7} />
      <Palm position={[-10.4, LAWN_TOP, -7.8]} scale={1.15} />
      <Palm position={[-11.2, LAWN_TOP, 2.2]} />
      {quality === 'high' && <Palm position={[3.2, LAWN_TOP, -8.8]} scale={0.95} />}
      <Tree position={[-10.8, LAWN_TOP, -4.2]} scale={1.05} />
      <Tree position={[10.6, LAWN_TOP, -6.5]} />
    </group>
  )
}
