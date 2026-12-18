import type { Material } from 'three'
import type { Vec3Tuple } from '../../types/vec3.type'

interface BlockProps {
  size: Vec3Tuple
  position?: Vec3Tuple
  rotation?: Vec3Tuple
  material: Material | Material[]
  castShadow?: boolean
  receiveShadow?: boolean
}

/** A box mesh: the basic building block of the model. */
export function Block({ size, position, rotation, material, castShadow = false, receiveShadow = true }: BlockProps) {
  return (
    <mesh position={position} rotation={rotation} material={material} castShadow={castShadow} receiveShadow={receiveShadow}>
      <boxGeometry args={size} />
    </mesh>
  )
}
