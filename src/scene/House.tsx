import { useLayoutEffect, useRef } from 'react'
import type { Group } from 'three'
import { CAMERA_PATHS } from '../constants/cameraKeyframes.constant'
import {
  FLOOR_LEVEL,
  GARAGE_FOOTPRINT,
  GROUND_COLUMNS,
  GROUND_FOOTPRINT,
  GROUND_PARTITION_X,
  SLAB_THICKNESS,
  STOREY_HEIGHT,
  UPPER_COLUMNS,
  UPPER_FLOOR_LEVEL,
  UPPER_FOOTPRINT,
  UPPER_PARTITION_X,
} from '../constants/houseLayout.constant'
import type { CameraState } from '../types/cameraState.interface'
import type { HouseParts } from '../types/houseParts.interface'
import type { SceneLayout } from '../types/sceneLayout.type'
import { buildConstructionTimeline } from './buildConstructionTimeline'
import { Balcony } from './parts/Balcony'
import { Beams } from './parts/Beams'
import { BoundaryWall, Gate } from './parts/BoundaryWall'
import { Columns } from './parts/Columns'
import { Door } from './parts/Door'
import { Foundation } from './parts/Foundation'
import { Garage } from './parts/Garage'
import { InteriorsGround, InteriorsUpper } from './parts/Interiors'
import { Garden, Lawn, Pool } from './parts/Landscape'
import { Plot } from './parts/Plot'
import { GarageParapet, Roof } from './parts/Roof'
import { Screen } from './parts/Screen'
import { Site } from './parts/Site'
import { Slab } from './parts/Slab'
import { UpperSlab } from './parts/UpperSlab'
import { Walls } from './parts/Walls'
import { Windows } from './parts/Windows'
import { ShowcaseEffects } from './ShowcaseEffects'

type PartName = keyof HouseParts

interface HouseProps {
  layout: SceneLayout
  cameraState: CameraState
  onTimelineReady: (timeline: gsap.core.Timeline | null) => void
}

const PART_NAMES: PartName[] = [
  'terrainMarks', 'foundation', 'slab', 'columnsGround', 'beamsGround', 'upperSlab', 'columnsUpper', 'beamsUpper',
  'wallsGround', 'wallsUpper', 'windowsGround', 'windowsUpper', 'door', 'doorLeaf', 'garage', 'balcony', 'screen',
  'roof', 'garageParapet', 'lawn', 'pool', 'garden', 'boundaryWall', 'gate', 'interiorsGround', 'interiorsUpper',
]

/**
 * Assembles the site and the house, and builds the scroll timeline over the named parts.
 * The house is split into three level groups (ground, upper, roof) so the exploded view can lift them apart.
 */
export function House({ layout, cameraState, onTimelineReady }: HouseProps) {
  const parts = useRef<Partial<Record<PartName, Group | null>>>({})
  const upperLevel = useRef<Group>(null)
  const roofLevel = useRef<Group>(null)
  const bind = (name: PartName) => (node: Group | null) => {
    parts.current[name] = node
  }

  useLayoutEffect(() => {
    const current = parts.current
    if (PART_NAMES.some((name) => !current[name])) return
    const timeline = buildConstructionTimeline(current as HouseParts, cameraState, CAMERA_PATHS[layout])
    onTimelineReady(timeline)
    return () => {
      onTimelineReady(null)
      timeline.progress(0).kill()
    }
  }, [layout, cameraState, onTimelineReady])

  const groundBeamTop = UPPER_FLOOR_LEVEL - SLAB_THICKNESS
  const upperBeamTop = groundBeamTop + STOREY_HEIGHT

  return (
    <group name="world">
      <Site />
      <Plot marksRef={bind('terrainMarks')} />
      <Lawn ref={bind('lawn')} />
      <Pool ref={bind('pool')} />
      <Garden ref={bind('garden')} />
      <BoundaryWall ref={bind('boundaryWall')} />
      <Gate ref={bind('gate')} />

      <group name="groundLevel">
        <Foundation ref={bind('foundation')} />
        <Slab ref={bind('slab')} />
        <Columns ref={bind('columnsGround')} name="columnsGround" positions={GROUND_COLUMNS} baseY={FLOOR_LEVEL} height={groundBeamTop - FLOOR_LEVEL} />
        <Beams ref={bind('beamsGround')} name="beamsGround" footprints={[GROUND_FOOTPRINT, GARAGE_FOOTPRINT]} crossX={[GROUND_PARTITION_X]} topY={groundBeamTop} />
        <Walls ref={bind('wallsGround')} level="ground" />
        <Windows ref={bind('windowsGround')} level="ground" />
        <Door ref={bind('door')} leafRef={bind('doorLeaf')} />
        <Garage ref={bind('garage')} />
        <InteriorsGround ref={bind('interiorsGround')} />
      </group>

      <group ref={upperLevel} name="upperLevel">
        <UpperSlab ref={bind('upperSlab')} />
        <Columns ref={bind('columnsUpper')} name="columnsUpper" positions={UPPER_COLUMNS} baseY={UPPER_FLOOR_LEVEL} height={upperBeamTop - UPPER_FLOOR_LEVEL} />
        <Beams ref={bind('beamsUpper')} name="beamsUpper" footprints={[UPPER_FOOTPRINT]} crossX={[UPPER_PARTITION_X]} topY={upperBeamTop} />
        <Walls ref={bind('wallsUpper')} level="upper" />
        <Windows ref={bind('windowsUpper')} level="upper" />
        <Balcony ref={bind('balcony')} />
        <Screen ref={bind('screen')} />
        <GarageParapet ref={bind('garageParapet')} />
        <InteriorsUpper ref={bind('interiorsUpper')} />
      </group>

      <group ref={roofLevel} name="roofLevel">
        <Roof ref={bind('roof')} />
      </group>

      <ShowcaseEffects levels={{ upper: upperLevel, roof: roofLevel }} />
    </group>
  )
}
