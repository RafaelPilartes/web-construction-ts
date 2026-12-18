import { useMemo, type Ref } from 'react'
import { ExtrudeGeometry, Shape, type Group } from 'three'
import {
  FLOOR_LEVEL,
  HALF_WIDTH,
  ROOF_OVERHANG,
  ROOF_RISE,
  ROOF_THICKNESS,
  STOREY_HEIGHT,
  WALL_LINE_X,
  WALL_LINE_Z,
  WALL_THICKNESS,
} from '../../constants/houseLayout.constant'
import { MATERIALS } from '../materials'
import { Block } from './Block'

/** Top of the beams, where the roof bears on the walls. */
const BEARING_Y = FLOOR_LEVEL + STOREY_HEIGHT
const PITCH = Math.atan(ROOF_RISE / WALL_LINE_Z)
const EAVE_Z = WALL_LINE_Z + ROOF_OVERHANG + WALL_THICKNESS / 2
const SLOPE_LENGTH = EAVE_Z / Math.cos(PITCH)
const ROOF_WIDTH = (HALF_WIDTH + ROOF_OVERHANG) * 2
const RIDGE_Y = BEARING_Y + ROOF_RISE

/** Box faces: +x, -x, +y (top), -y (underside), +z, -z. */
const SLOPE_MATERIALS = [
  MATERIALS.roofRidge,
  MATERIALS.roofRidge,
  MATERIALS.roof,
  MATERIALS.roofUnderside,
  MATERIALS.roofRidge,
  MATERIALS.roofRidge,
]

const undersideYAt = (z: number) => BEARING_Y + (WALL_LINE_Z - Math.abs(z)) * Math.tan(PITCH)

function RoofSlope({ side }: { side: 1 | -1 }) {
  const middleZ = (side * EAVE_Z) / 2
  const normalOffset = ROOF_THICKNESS / 2
  return (
    <mesh
      position={[0, undersideYAt(middleZ) + normalOffset * Math.cos(PITCH), middleZ + side * normalOffset * Math.sin(PITCH)]}
      rotation={[side * PITCH, 0, 0]}
      material={SLOPE_MATERIALS}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[ROOF_WIDTH, ROOF_THICKNESS, SLOPE_LENGTH]} />
    </mesh>
  )
}

function GableEnd({ x, geometry }: { x: number; geometry: ExtrudeGeometry }) {
  return (
    <mesh
      geometry={geometry}
      position={[x - WALL_THICKNESS / 2, 0, 0]}
      rotation={[0, Math.PI / 2, 0]}
      material={MATERIALS.wall}
      castShadow
      receiveShadow
    />
  )
}

/** Gable roof with its two triangular gable walls. The whole group drops into place. */
export function Roof({ ref }: { ref: Ref<Group> }) {
  const gableGeometry = useMemo(() => {
    const shape = new Shape()
    shape.moveTo(-WALL_LINE_Z, BEARING_Y)
    shape.lineTo(WALL_LINE_Z, BEARING_Y)
    shape.lineTo(0, RIDGE_Y - 0.02)
    shape.closePath()
    return new ExtrudeGeometry(shape, { depth: WALL_THICKNESS, bevelEnabled: false })
  }, [])

  return (
    <group ref={ref} name="roof">
      <RoofSlope side={1} />
      <RoofSlope side={-1} />
      <Block
        size={[ROOF_WIDTH + 0.04, 0.12, 0.3]}
        position={[0, RIDGE_Y + ROOF_THICKNESS / Math.cos(PITCH) - 0.02, 0]}
        material={MATERIALS.roofRidge}
        castShadow
      />
      <GableEnd x={WALL_LINE_X} geometry={gableGeometry} />
      <GableEnd x={-WALL_LINE_X} geometry={gableGeometry} />
    </group>
  )
}
