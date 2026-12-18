import type { Material } from 'three'
import type { Footprint } from '../../types/footprint.interface'
import { Block } from './Block'

interface FootprintBlockProps {
  footprint: Footprint
  bottom: number
  top: number
  material: Material | Material[]
  castShadow?: boolean
  receiveShadow?: boolean
}

/** A box filling a footprint between two heights. */
export function FootprintBlock({ footprint, bottom, top, material, castShadow, receiveShadow }: FootprintBlockProps) {
  return (
    <Block
      size={[footprint.maxX - footprint.minX, top - bottom, footprint.maxZ - footprint.minZ]}
      position={[(footprint.minX + footprint.maxX) / 2, (bottom + top) / 2, (footprint.minZ + footprint.maxZ) / 2]}
      material={material}
      castShadow={castShadow}
      receiveShadow={receiveShadow}
    />
  )
}
