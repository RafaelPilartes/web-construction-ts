import { useMemo, type Ref } from 'react'
import type { Group } from 'three'
import {
  FLOOR_LEVEL,
  GROUND_FOOTPRINT,
  GROUND_PARTITION_X,
  LIVING_ROOM,
  UPPER_FLOOR_LEVEL,
  UPPER_FOOTPRINT,
  UPPER_PARTITION_X,
  WALL_THICKNESS,
} from '../../constants/houseLayout.constant'
import { SCENE_COLORS } from '../../constants/sceneColors.constant'
import { registerLight } from '../lightRegistry'
import { MATERIALS } from '../materials'
import { useSceneQuality } from '../sceneQualityContext'
import { Block } from './Block'
import { FootprintBlock } from './FootprintBlock'

const FL = FLOOR_LEVEL
const UFL = UPPER_FLOOR_LEVEL
const SOFA_X = -3
const SOFA_Z = LIVING_ROOM.minZ + 1.15
const TABLE_Z = SOFA_Z + 1.45

function Sofa() {
  const quality = useSceneQuality()
  const detailed = quality === 'high'
  return (
    <group position={[SOFA_X, FL, SOFA_Z]}>
      <Block size={[2.7, 0.38, 0.98]} position={[0, 0.19, 0]} material={MATERIALS.sofa} castShadow={detailed} />
      <Block size={[2.7, 0.42, 0.22]} position={[0, 0.58, -0.38]} material={MATERIALS.sofa} castShadow={detailed} />
      <Block size={[0.2, 0.56, 0.98]} position={[-1.25, 0.28, 0]} material={MATERIALS.sofa} />
      <Block size={[0.2, 0.56, 0.98]} position={[1.25, 0.28, 0]} material={MATERIALS.sofa} />
      {detailed && (
        <>
          <Block size={[1.12, 0.13, 0.72]} position={[-0.57, 0.445, 0.1]} material={MATERIALS.sofa} />
          <Block size={[1.12, 0.13, 0.72]} position={[0.57, 0.445, 0.1]} material={MATERIALS.sofa} />
          <Block size={[0.45, 0.4, 0.13]} position={[-0.75, 0.7, -0.2]} rotation={[-0.22, 0.18, 0]} material={MATERIALS.cushion} />
          <Block size={[0.45, 0.4, 0.13]} position={[0.82, 0.7, -0.2]} rotation={[-0.22, -0.12, 0]} material={MATERIALS.linen} />
          <Block size={[0.6, 0.06, 0.5]} position={[0.5, 0.54, 0.2]} rotation={[0, 0.3, 0]} material={MATERIALS.rug} />
        </>
      )}
    </group>
  )
}

function CoffeeTable() {
  const quality = useSceneQuality()
  const segments = quality === 'high' ? 40 : 16
  return (
    <group position={[SOFA_X, FL, TABLE_Z]}>
      <mesh position={[0, 0.36, 0]} material={MATERIALS.wood} castShadow={quality === 'high'} receiveShadow>
        <cylinderGeometry args={[0.6, 0.6, 0.05, segments]} />
      </mesh>
      <mesh position={[0, 0.17, 0]} material={MATERIALS.woodDark} receiveShadow>
        <cylinderGeometry args={[0.32, 0.38, 0.34, segments]} />
      </mesh>
      {quality === 'high' && (
        <>
          <mesh position={[0.18, 0.47, -0.08]} material={MATERIALS.cushion}>
            <cylinderGeometry args={[0.08, 0.06, 0.18, 16]} />
          </mesh>
          <Block size={[0.32, 0.05, 0.24]} position={[-0.2, 0.41, 0.08]} rotation={[0, 0.4, 0]} material={MATERIALS.books[1]} />
        </>
      )}
    </group>
  )
}

function Armchair({ x, y = FL, z, rotationY }: { x: number; y?: number; z: number; rotationY: number }) {
  return (
    <group position={[x, y, z]} rotation={[0, rotationY, 0]}>
      <Block size={[0.86, 0.4, 0.82]} position={[0, 0.2, 0]} material={MATERIALS.cushion} />
      <Block size={[0.86, 0.46, 0.16]} position={[0, 0.62, -0.33]} material={MATERIALS.cushion} />
      <Block size={[0.1, 0.55, 0.82]} position={[-0.43, 0.28, 0]} material={MATERIALS.woodDark} />
      <Block size={[0.1, 0.55, 0.82]} position={[0.43, 0.28, 0]} material={MATERIALS.woodDark} />
    </group>
  )
}

function FloorLamp({ x, z }: { x: number; z: number }) {
  const quality = useSceneQuality()
  const lightRef = useMemo(() => registerLight('interior', 3.2), [])
  return (
    <group position={[x, FL, z]}>
      <mesh position={[0, 0.02, 0]} material={MATERIALS.frame}>
        <cylinderGeometry args={[0.18, 0.18, 0.04, quality === 'high' ? 24 : 10]} />
      </mesh>
      <mesh position={[0, 0.78, 0]} material={MATERIALS.frame}>
        <cylinderGeometry args={[0.014, 0.014, 1.56, 6]} />
      </mesh>
      <mesh position={[0, 1.62, 0]} material={MATERIALS.lampShade}>
        <cylinderGeometry args={[0.17, 0.25, 0.34, quality === 'high' ? 24 : 12, 1, true]} />
      </mesh>
      <pointLight ref={lightRef} position={[0, 1.5, 0.15]} color={SCENE_COLORS.warmLight} distance={7} decay={2} />
    </group>
  )
}

function PottedPlant({ x, y, z, scale = 1 }: { x: number; y: number; z: number; scale?: number }) {
  const quality = useSceneQuality()
  return (
    <group position={[x, y, z]} scale={scale}>
      <mesh position={[0, 0.25, 0]} material={MATERIALS.concreteDark}>
        <cylinderGeometry args={[0.24, 0.19, 0.5, quality === 'high' ? 18 : 8]} />
      </mesh>
      <mesh position={[0, 0.95, 0]} material={MATERIALS.foliage}>
        <icosahedronGeometry args={[0.45, quality === 'high' ? 1 : 0]} />
      </mesh>
      {quality === 'high' && (
        <mesh position={[0.15, 1.38, 0.05]} material={MATERIALS.foliageDark}>
          <icosahedronGeometry args={[0.3, 1]} />
        </mesh>
      )}
    </group>
  )
}

function Shelf() {
  const quality = useSceneQuality()
  const faceX = GROUND_PARTITION_X - WALL_THICKNESS / 2
  return (
    <group position={[faceX - 0.18, FL, 2.4]}>
      <Block size={[0.34, 1.9, 2]} position={[0, 0.95, 0]} material={MATERIALS.shelf} />
      {quality === 'high' &&
        [0.5, 1.15].flatMap((rowY, rowIndex) =>
          [0, 1, 2, 3, 4, 5].map((bookIndex) => (
            <Block
              key={`${rowIndex}-${bookIndex}`}
              size={[0.22, 0.26 + ((bookIndex + rowIndex) % 3) * 0.05, 0.07]}
              position={[-0.18, rowY + 0.16, -0.7 + bookIndex * 0.09 + rowIndex * 0.6]}
              material={MATERIALS.books[(bookIndex + rowIndex) % MATERIALS.books.length]}
            />
          )),
        )}
    </group>
  )
}

function Kitchen() {
  const quality = useSceneQuality()
  const lightRef = useMemo(() => registerLight('interior', 3), [])
  const islandX = 1.6
  return (
    <group>
      <Block size={[1, 0.88, 2.1]} position={[islandX, FL + 0.44, -0.4]} material={MATERIALS.timberDark} />
      <Block size={[1.1, 0.05, 2.2]} position={[islandX, FL + 0.9, -0.4]} material={MATERIALS.coping} />
      <Block size={[2.3, 0.9, 0.62]} position={[1.55, FL + 0.45, GROUND_FOOTPRINT.minZ + 0.55]} material={MATERIALS.timberDark} />
      <Block size={[2.3, 0.05, 0.64]} position={[1.55, FL + 0.92, GROUND_FOOTPRINT.minZ + 0.55]} material={MATERIALS.coping} />
      {quality === 'high' &&
        [-1, -0.1].map((z) => (
          <mesh key={z} position={[islandX - 0.75, FL + 0.33, z]} material={MATERIALS.frame}>
            <cylinderGeometry args={[0.17, 0.17, 0.66, 14]} />
          </mesh>
        ))}
      {quality === 'high' && <pointLight ref={lightRef} position={[islandX, FL + 2.3, -0.4]} color={SCENE_COLORS.warmLight} distance={6} decay={2} />}
    </group>
  )
}

/** Ground floor: oak floor, the living room furniture and the kitchen. */
export function InteriorsGround({ ref }: { ref: Ref<Group> }) {
  const fillLightRef = useMemo(() => registerLight('interior', 4), [])
  const floor = {
    minX: GROUND_FOOTPRINT.minX + WALL_THICKNESS,
    maxX: GROUND_FOOTPRINT.maxX - WALL_THICKNESS,
    minZ: GROUND_FOOTPRINT.minZ + WALL_THICKNESS,
    maxZ: GROUND_FOOTPRINT.maxZ - WALL_THICKNESS,
  }
  return (
    <group ref={ref} name="interiorsGround">
      <FootprintBlock footprint={floor} bottom={FL} top={FL + 0.02} material={MATERIALS.floor} />
      <Block size={[3.6, 0.015, 2.7]} position={[SOFA_X, FL + 0.03, SOFA_Z + 1.2]} material={MATERIALS.rug} />
      <Sofa />
      <CoffeeTable />
      <Armchair x={-1} z={TABLE_Z - 0.2} rotationY={-Math.PI / 2 + 0.35} />
      <FloorLamp x={LIVING_ROOM.minX + 0.45} z={LIVING_ROOM.minZ + 0.5} />
      <PottedPlant x={LIVING_ROOM.minX + 0.5} y={FL} z={0.5} scale={1.15} />
      <PottedPlant x={LIVING_ROOM.maxX - 0.55} y={FL} z={LIVING_ROOM.minZ + 0.5} />
      <Shelf />
      <Kitchen />
      <pointLight ref={fillLightRef} position={[SOFA_X + 0.5, FL + 2, -0.6]} color={SCENE_COLORS.warmLight} distance={9} decay={2} />
    </group>
  )
}

/** First floor: main bedroom and a study, seen in the exploded view. */
export function InteriorsUpper({ ref }: { ref: Ref<Group> }) {
  const quality = useSceneQuality()
  const lightRef = useMemo(() => registerLight('interior', 5), [])
  const bedX = (UPPER_FOOTPRINT.minX + UPPER_PARTITION_X) / 2
  const bedZ = UPPER_FOOTPRINT.minZ + 1.45
  const floor = {
    minX: UPPER_FOOTPRINT.minX + WALL_THICKNESS,
    maxX: UPPER_FOOTPRINT.maxX - WALL_THICKNESS,
    minZ: UPPER_FOOTPRINT.minZ + WALL_THICKNESS,
    maxZ: UPPER_FOOTPRINT.maxZ - WALL_THICKNESS,
  }
  return (
    <group ref={ref} name="interiorsUpper">
      <FootprintBlock footprint={floor} bottom={UFL} top={UFL + 0.02} material={MATERIALS.floor} />
      <Block size={[3, 0.015, 2.4]} position={[bedX, UFL + 0.03, bedZ + 0.6]} material={MATERIALS.rug} />
      <Block size={[1.9, 0.4, 2.15]} position={[bedX, UFL + 0.2, bedZ]} material={MATERIALS.woodDark} />
      <Block size={[1.82, 0.16, 1.7]} position={[bedX, UFL + 0.48, bedZ + 0.2]} material={MATERIALS.linen} />
      <Block size={[1.9, 0.9, 0.1]} position={[bedX, UFL + 0.45, bedZ - 1.05]} material={MATERIALS.timber} />
      <Block size={[0.6, 0.14, 0.4]} position={[bedX - 0.45, UFL + 0.6, bedZ - 0.75]} material={MATERIALS.linen} />
      <Block size={[0.6, 0.14, 0.4]} position={[bedX + 0.45, UFL + 0.6, bedZ - 0.75]} material={MATERIALS.linen} />
      <Block size={[1.82, 0.05, 0.6]} position={[bedX, UFL + 0.58, bedZ + 0.75]} material={MATERIALS.cushion} />
      <Block size={[0.45, 0.45, 0.4]} position={[bedX - 1.3, UFL + 0.225, bedZ - 0.85]} material={MATERIALS.timber} />
      <Block size={[0.45, 0.45, 0.4]} position={[bedX + 1.3, UFL + 0.225, bedZ - 0.85]} material={MATERIALS.timber} />
      <Block size={[2, 0.05, 0.7]} position={[0.6, UFL + 0.76, UPPER_FOOTPRINT.minZ + 0.6]} material={MATERIALS.wood} />
      <Block size={[0.06, 0.74, 0.6]} position={[-0.35, UFL + 0.37, UPPER_FOOTPRINT.minZ + 0.6]} material={MATERIALS.frame} />
      <Block size={[0.06, 0.74, 0.6]} position={[1.55, UFL + 0.37, UPPER_FOOTPRINT.minZ + 0.6]} material={MATERIALS.frame} />
      <Armchair x={0.6} y={UFL} z={UPPER_FOOTPRINT.minZ + 1.35} rotationY={Math.PI} />
      {quality === 'high' && <PottedPlant x={2.3} y={UFL} z={2.6} />}
      <pointLight ref={lightRef} position={[-2, UFL + 2.4, -1]} color={SCENE_COLORS.warmLight} distance={10} decay={2} />
    </group>
  )
}
