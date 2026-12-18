import { useLayoutEffect, useRef } from 'react'
import type { Group, PointLight } from 'three'
import { CAMERA_PATHS } from '../constants/cameraKeyframes.constant'
import type { CameraState } from '../types/cameraState.interface'
import type { SceneLayout } from '../types/sceneLayout.type'
import { buildConstructionTimeline } from './buildConstructionTimeline'
import { Beams } from './parts/Beams'
import { Columns } from './parts/Columns'
import { Door } from './parts/Door'
import { Foundation } from './parts/Foundation'
import { LivingRoom } from './parts/LivingRoom'
import { Roof } from './parts/Roof'
import { Slab } from './parts/Slab'
import { Terrain } from './parts/Terrain'
import { Walls } from './parts/Walls'
import { Windows } from './parts/Windows'

interface HouseProps {
  layout: SceneLayout
  cameraState: CameraState
  onTimelineReady: (timeline: gsap.core.Timeline | null) => void
}

/** Assembles the named parts and builds the scroll timeline over them. */
export function House({ layout, cameraState, onTimelineReady }: HouseProps) {
  const terrainMarks = useRef<Group>(null)
  const foundation = useRef<Group>(null)
  const slab = useRef<Group>(null)
  const columns = useRef<Group>(null)
  const beams = useRef<Group>(null)
  const walls = useRef<Group>(null)
  const windows = useRef<Group>(null)
  const door = useRef<Group>(null)
  const doorLeaf = useRef<Group>(null)
  const roof = useRef<Group>(null)
  const livingRoom = useRef<Group>(null)
  const lampLight = useRef<PointLight>(null)
  const fillLight = useRef<PointLight>(null)

  useLayoutEffect(() => {
    const required = [terrainMarks, foundation, slab, columns, beams, walls, windows, door, doorLeaf, roof, livingRoom]
    if (required.some((ref) => !ref.current)) return
    const timeline = buildConstructionTimeline(
      {
        terrainMarks: terrainMarks.current!,
        foundation: foundation.current!,
        slab: slab.current!,
        columns: columns.current!,
        beams: beams.current!,
        walls: walls.current!,
        windows: windows.current!,
        door: door.current!,
        doorLeaf: doorLeaf.current!,
        roof: roof.current!,
        livingRoom: livingRoom.current!,
        interiorLights: [lampLight.current, fillLight.current].filter((light) => light !== null),
      },
      cameraState,
      CAMERA_PATHS[layout],
    )
    onTimelineReady(timeline)
    return () => {
      onTimelineReady(null)
      timeline.progress(0).kill()
    }
  }, [layout, cameraState, onTimelineReady])

  return (
    <group name="house">
      <Terrain marksRef={terrainMarks} />
      <Foundation ref={foundation} />
      <Slab ref={slab} />
      <Columns ref={columns} />
      <Beams ref={beams} />
      <Walls ref={walls} />
      <Windows ref={windows} />
      <Door ref={door} leafRef={doorLeaf} />
      <Roof ref={roof} />
      <LivingRoom ref={livingRoom} lampLightRef={lampLight} fillLightRef={fillLight} />
    </group>
  )
}
