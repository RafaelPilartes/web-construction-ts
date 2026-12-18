import { useMemo } from 'react'
import { SCENE_COLORS } from '../../constants/sceneColors.constant'
import {
  FAR_SIDEWALK,
  NEIGHBOURS,
  SIDEWALK,
  STREET,
  STREET_LAMPS,
  STREET_LENGTH,
  STREET_TREES,
  type NeighbourHouse,
} from '../../constants/siteLayout.constant'
import type { Vec3Tuple } from '../../types/vec3.type'
import { registerLight } from '../lightRegistry'
import { MATERIALS } from '../materials'
import { useSceneQuality } from '../sceneQualityContext'
import { Block } from './Block'
import { Tree } from './Vegetation'

const GROUND_SIZE = 600

function Neighbour({ house }: { house: NeighbourHouse }) {
  const [width, height, depth] = house.size
  const [x, , z] = house.position
  const facingStreet = z < 9 ? 1 : -1
  return (
    <group position={[x, 0, z]}>
      <Block size={[width, height, depth]} position={[0, height / 2, 0]} material={MATERIALS.neighbour} receiveShadow={false} />
      <Block size={[width + 0.1, 0.4, depth + 0.1]} position={[0, height + 0.2, 0]} material={MATERIALS.neighbourAccent} receiveShadow={false} />
      <Block
        size={[width * 0.35, 1.3, 0.05]}
        position={[-width * 0.15, 1.6, facingStreet * (depth / 2 + 0.03)]}
        material={MATERIALS.neighbourWindow}
        receiveShadow={false}
      />
      {house.upper && (
        <>
          <Block
            size={[width * house.upper.width, 3, depth * house.upper.depth]}
            position={[house.upper.offsetX, height + 0.4 + 1.5, 0]}
            material={MATERIALS.neighbour}
            receiveShadow={false}
          />
          <Block
            size={[width * house.upper.width * 0.45, 1.2, 0.05]}
            position={[house.upper.offsetX + 0.6, height + 2, facingStreet * ((depth * house.upper.depth) / 2 + 0.03)]}
            material={MATERIALS.neighbourWindow}
            receiveShadow={false}
          />
        </>
      )}
      <Block size={[width + 4, 1.5, 0.2]} position={[0, 0.75, facingStreet * (depth / 2 + 3)]} material={MATERIALS.neighbourAccent} receiveShadow={false} />
    </group>
  )
}

function StreetLamp({ position }: { position: Vec3Tuple }) {
  const quality = useSceneQuality()
  const lightRef = useMemo(() => registerLight('street', 9), [])
  return (
    <group position={position}>
      <mesh position={[0, 2.6, 0]} material={MATERIALS.streetLamp}>
        <cylinderGeometry args={[0.05, 0.07, 5.2, 8]} />
      </mesh>
      <Block size={[1.1, 0.06, 0.08]} position={[0.5, 5.15, 0]} material={MATERIALS.streetLamp} receiveShadow={false} />
      <Block size={[0.45, 0.1, 0.22]} position={[1, 5.08, 0]} material={MATERIALS.streetLampHead} receiveShadow={false} />
      {quality === 'high' && <pointLight ref={lightRef} position={[1, 4.7, 0]} color={SCENE_COLORS.warmLight} distance={14} decay={1.6} />}
    </group>
  )
}

/** Ground to the horizon, the street with its sidewalks, street trees and lamps, and the neighbours. */
export function Site() {
  const quality = useSceneQuality()
  const neighbours = quality === 'high' ? NEIGHBOURS : NEIGHBOURS.filter((_, index) => index % 2 === 0)
  const streetTrees = quality === 'high' ? STREET_TREES : STREET_TREES.filter((_, index) => index % 2 === 0)
  const streetWidth = STREET.maxZ - STREET.minZ
  const dashes = useMemo(() => Array.from({ length: 22 }, (_, index) => -63 + index * 6), [])

  return (
    <group name="site">
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} material={MATERIALS.ground} receiveShadow>
        <planeGeometry args={[GROUND_SIZE, GROUND_SIZE]} />
      </mesh>

      <Block
        size={[STREET_LENGTH, 0.02, streetWidth]}
        position={[0, 0, (STREET.minZ + STREET.maxZ) / 2]}
        material={MATERIALS.asphalt}
      />
      {dashes.map((x) => (
        <Block key={x} size={[2.4, 0.01, 0.12]} position={[x, 0.016, (STREET.minZ + STREET.maxZ) / 2]} material={MATERIALS.roadLine} />
      ))}
      {[SIDEWALK, FAR_SIDEWALK].map((walk) => (
        <group key={walk.minZ}>
          <Block
            size={[STREET_LENGTH, SIDEWALK.height, walk.maxZ - walk.minZ]}
            position={[0, SIDEWALK.height / 2, (walk.minZ + walk.maxZ) / 2]}
            material={MATERIALS.sidewalk}
          />
          <Block
            size={[STREET_LENGTH, SIDEWALK.height + 0.02, 0.16]}
            position={[0, (SIDEWALK.height + 0.02) / 2, walk === SIDEWALK ? walk.maxZ - 0.08 : walk.minZ + 0.08]}
            material={MATERIALS.curb}
          />
        </group>
      ))}

      {streetTrees.map((position) => (
        <Tree key={position.join(',')} position={[position[0], SIDEWALK.height, position[2]]} scale={0.9} castShadow={false} />
      ))}
      {STREET_LAMPS.map((position) => (
        <StreetLamp key={position.join(',')} position={[position[0], SIDEWALK.height, position[2]]} />
      ))}
      {neighbours.map((house) => (
        <Neighbour key={house.position.join(',')} house={house} />
      ))}
    </group>
  )
}
