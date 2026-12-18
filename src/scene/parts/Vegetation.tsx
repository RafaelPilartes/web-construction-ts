import type { Vec3Tuple } from '../../types/vec3.type'
import { MATERIALS } from '../materials'
import { useSceneQuality } from '../sceneQualityContext'

interface PlantProps {
  position: Vec3Tuple
  scale?: number
  castShadow?: boolean
}

/** Rounded shade tree, low-poly like a model tree. */
export function Tree({ position, scale = 1, castShadow = true }: PlantProps) {
  const quality = useSceneQuality()
  const cast = castShadow && quality === 'high'
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1, 0]} material={MATERIALS.trunk} castShadow={cast}>
        <cylinderGeometry args={[0.1, 0.15, 2, quality === 'high' ? 8 : 5]} />
      </mesh>
      <mesh position={[0, 2.8, 0]} material={MATERIALS.foliage} castShadow={cast}>
        <icosahedronGeometry args={[1.5, quality === 'high' ? 1 : 0]} />
      </mesh>
      {quality === 'high' && (
        <mesh position={[0.7, 2.2, 0.4]} material={MATERIALS.foliageDark} castShadow={cast}>
          <icosahedronGeometry args={[0.9, 1]} />
        </mesh>
      )}
    </group>
  )
}

const PALM_LEAVES = 7

/** Slim palm with a fan of leaves. */
export function Palm({ position, scale = 1, castShadow = true }: PlantProps) {
  const quality = useSceneQuality()
  const cast = castShadow && quality === 'high'
  const leaves = Array.from({ length: quality === 'high' ? PALM_LEAVES : 5 }, (_, index) => index)
  return (
    <group position={position} scale={scale}>
      <mesh position={[0.15, 2.2, 0]} rotation={[0, 0, -0.07]} material={MATERIALS.trunk} castShadow={cast}>
        <cylinderGeometry args={[0.09, 0.15, 4.4, quality === 'high' ? 8 : 5]} />
      </mesh>
      <group position={[0.3, 4.35, 0]}>
        {leaves.map((index) => (
          <group key={index} rotation={[0, (index / leaves.length) * Math.PI * 2, 0]}>
            <mesh position={[0.85, -0.25, 0]} rotation={[0, 0, -0.45]} material={MATERIALS.palm} castShadow={cast}>
              <boxGeometry args={[1.8, 0.03, 0.42]} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  )
}

/** Low rounded shrub. */
export function Shrub({ position, scale = 1 }: PlantProps) {
  const quality = useSceneQuality()
  return (
    <mesh position={[position[0], position[1] + 0.35 * scale, position[2]]} scale={scale} material={MATERIALS.foliageDark}>
      <icosahedronGeometry args={[0.5, quality === 'high' ? 1 : 0]} />
    </mesh>
  )
}
