import type { Ref } from 'react'
import type { Group, PointLight } from 'three'
import { SCENE_COLORS } from '../../constants/sceneColors.constant'
import { FLOOR_LEVEL, PARTITION_X, WALL_LINE_X, WALL_LINE_Z, WALL_THICKNESS } from '../../constants/houseLayout.constant'
import { MATERIALS } from '../materials'
import { useSceneQuality } from '../sceneQualityContext'
import { Block } from './Block'

const FL = FLOOR_LEVEL
const INNER_LEFT = -WALL_LINE_X + WALL_THICKNESS / 2
const INNER_RIGHT = PARTITION_X - WALL_THICKNESS / 2
const INNER_BACK = -WALL_LINE_Z + WALL_THICKNESS / 2
const ROOM_CENTER_X = (INNER_LEFT + INNER_RIGHT) / 2

const SOFA_X = -2.15
const SOFA_Z = INNER_BACK + 0.5

function Sofa() {
  const quality = useSceneQuality()
  return (
    <group position={[SOFA_X, FL, SOFA_Z]}>
      <Block size={[2.3, 0.42, 0.92]} position={[0, 0.21, 0]} material={MATERIALS.sofa} castShadow={quality === 'high'} />
      <Block size={[2.3, 0.5, 0.2]} position={[0, 0.62, -0.36]} material={MATERIALS.sofa} castShadow={quality === 'high'} />
      <Block size={[0.18, 0.6, 0.92]} position={[-1.06, 0.3, 0]} material={MATERIALS.sofa} />
      <Block size={[0.18, 0.6, 0.92]} position={[1.06, 0.3, 0]} material={MATERIALS.sofa} />
      {quality === 'high' && (
        <>
          <Block size={[0.95, 0.12, 0.66]} position={[-0.47, 0.48, 0.08]} material={MATERIALS.sofa} />
          <Block size={[0.95, 0.12, 0.66]} position={[0.47, 0.48, 0.08]} material={MATERIALS.sofa} />
          <Block size={[0.42, 0.36, 0.12]} position={[-0.62, 0.72, -0.2]} rotation={[-0.2, 0.15, 0]} material={MATERIALS.cushion} />
          <Block size={[0.42, 0.36, 0.12]} position={[0.7, 0.72, -0.2]} rotation={[-0.2, -0.1, 0]} material={MATERIALS.rug} />
        </>
      )}
    </group>
  )
}

function CoffeeTable() {
  const quality = useSceneQuality()
  const legOffsets: [number, number][] = [
    [-0.5, -0.25],
    [0.5, -0.25],
    [-0.5, 0.25],
    [0.5, 0.25],
  ]
  return (
    <group position={[SOFA_X, FL, SOFA_Z + 1.45]}>
      <Block size={[1.2, 0.06, 0.62]} position={[0, 0.4, 0]} material={MATERIALS.wood} castShadow={quality === 'high'} />
      {quality === 'high' ? (
        legOffsets.map(([x, z]) => <Block key={`${x},${z}`} size={[0.05, 0.37, 0.05]} position={[x, 0.185, z]} material={MATERIALS.woodDark} />)
      ) : (
        <Block size={[1, 0.37, 0.45]} position={[0, 0.185, 0]} material={MATERIALS.woodDark} />
      )}
      {quality === 'high' && (
        <>
          <Block size={[0.3, 0.05, 0.22]} position={[-0.25, 0.455, 0.02]} rotation={[0, 0.3, 0]} material={MATERIALS.books[1]} />
          <mesh position={[0.3, 0.5, -0.05]} material={MATERIALS.cushion}>
            <cylinderGeometry args={[0.07, 0.05, 0.14, 12]} />
          </mesh>
        </>
      )}
    </group>
  )
}

function Armchair() {
  return (
    <group position={[0.35, FL, SOFA_Z + 1.25]} rotation={[0, -(Math.PI / 2 - 0.6), 0]}>
      <Block size={[0.85, 0.4, 0.8]} position={[0, 0.2, 0]} material={MATERIALS.cushion} />
      <Block size={[0.85, 0.48, 0.16]} position={[0, 0.62, -0.32]} material={MATERIALS.cushion} />
      <Block size={[0.12, 0.56, 0.8]} position={[-0.43, 0.28, 0]} material={MATERIALS.woodDark} />
      <Block size={[0.12, 0.56, 0.8]} position={[0.43, 0.28, 0]} material={MATERIALS.woodDark} />
    </group>
  )
}

function FloorLamp({ lightRef }: { lightRef: Ref<PointLight> }) {
  const quality = useSceneQuality()
  return (
    <group position={[INNER_LEFT + 0.45, FL, INNER_BACK + 0.45]}>
      <mesh position={[0, 0.02, 0]} material={MATERIALS.frame}>
        <cylinderGeometry args={[0.18, 0.18, 0.04, quality === 'high' ? 20 : 10]} />
      </mesh>
      <mesh position={[0, 0.75, 0]} material={MATERIALS.frame}>
        <cylinderGeometry args={[0.015, 0.015, 1.5, 6]} />
      </mesh>
      <mesh position={[0, 1.55, 0]} material={MATERIALS.lampShade}>
        <cylinderGeometry args={[0.16, 0.24, 0.32, quality === 'high' ? 24 : 12, 1, true]} />
      </mesh>
      <pointLight ref={lightRef} position={[0, 1.45, 0.1]} color={SCENE_COLORS.lampLight} intensity={0} distance={7} decay={2} />
    </group>
  )
}

function Plant() {
  const quality = useSceneQuality()
  return (
    <group position={[INNER_RIGHT - 0.4, FL, INNER_BACK + 0.4]}>
      <mesh position={[0, 0.22, 0]} material={MATERIALS.cushion} castShadow={quality === 'high'}>
        <cylinderGeometry args={[0.2, 0.16, 0.44, quality === 'high' ? 16 : 8]} />
      </mesh>
      <mesh position={[0, 0.85, 0]} material={MATERIALS.foliage}>
        <icosahedronGeometry args={[0.38, quality === 'high' ? 1 : 0]} />
      </mesh>
      {quality === 'high' && (
        <mesh position={[0.12, 1.2, 0.05]} material={MATERIALS.foliageDark}>
          <icosahedronGeometry args={[0.24, 1]} />
        </mesh>
      )}
    </group>
  )
}

function Shelf() {
  const quality = useSceneQuality()
  const bookRows = [0.42, 0.92]
  return (
    <group position={[INNER_RIGHT - 0.18, FL, 0.55]}>
      <Block size={[0.34, 1.5, 1.4]} position={[0, 0.75, 0]} material={MATERIALS.shelf} />
      {quality === 'high' &&
        bookRows.flatMap((rowY, rowIndex) =>
          [0, 1, 2, 3, 4].map((bookIndex) => (
            <Block
              key={`${rowIndex}-${bookIndex}`}
              size={[0.22, 0.26 + ((bookIndex + rowIndex) % 3) * 0.04, 0.07]}
              position={[-0.18, rowY + 0.15, -0.45 + bookIndex * 0.09 + rowIndex * 0.35]}
              material={MATERIALS.books[(bookIndex + rowIndex) % MATERIALS.books.length]}
            />
          )),
        )}
    </group>
  )
}

interface LivingRoomProps {
  ref: Ref<Group>
  lampLightRef: Ref<PointLight>
  fillLightRef: Ref<PointLight>
}

export function LivingRoom({ ref, lampLightRef, fillLightRef }: LivingRoomProps) {
  return (
    <group ref={ref} name="livingRoom">
      <Block
        size={[INNER_RIGHT - INNER_LEFT, 0.02, WALL_LINE_Z * 2 - WALL_THICKNESS]}
        position={[ROOM_CENTER_X, FL + 0.01, 0]}
        material={MATERIALS.floor}
      />
      <Block size={[3.1, 0.015, 2.3]} position={[SOFA_X, FL + 0.025, SOFA_Z + 1.25]} material={MATERIALS.rug} />
      <Sofa />
      <CoffeeTable />
      <Armchair />
      <FloorLamp lightRef={lampLightRef} />
      <Plant />
      <Shelf />
      <pointLight ref={fillLightRef} position={[ROOM_CENTER_X, FL + 2.4, -0.4]} color={SCENE_COLORS.lampLight} intensity={0} distance={9} decay={2} />
    </group>
  )
}
