import gsap from 'gsap'
import type { Object3D } from 'three'
import { PHASE_TRANSITIONS } from '../constants/phases.constant'
import type { CameraPath } from '../constants/cameraKeyframes.constant'
import type { CameraKeyframe } from '../types/cameraKeyframe.interface'
import type { CameraState } from '../types/cameraState.interface'
import type { HouseParts } from '../types/houseParts.interface'
import { sceneAnimatedState } from './sceneAnimatedState'

const HIDDEN = 0.001
const DOOR_OPEN_ANGLE = 1.75

export const cameraStateFrom = (keyframe: CameraKeyframe): CameraState => ({
  positionX: keyframe.position[0],
  positionY: keyframe.position[1],
  positionZ: keyframe.position[2],
  targetX: keyframe.target[0],
  targetY: keyframe.target[1],
  targetZ: keyframe.target[2],
  fov: keyframe.fov,
  shiftX: keyframe.shiftX,
  shiftY: keyframe.shiftY,
})

const childScales = (parent: Object3D) => parent.children.map((child) => child.scale)

/** Parts that only exist from their own phase on. At scale ~0 they would still draw as slivers, so they start hidden. */
const DEFERRED: (keyof HouseParts)[] = [
  'columnsGround', 'beamsGround', 'upperSlab', 'columnsUpper', 'beamsUpper', 'wallsGround', 'wallsUpper',
  'windowsGround', 'windowsUpper', 'door', 'garage', 'balcony', 'screen', 'roof', 'garageParapet', 'lawn',
  'pool', 'garden', 'boundaryWall', 'gate', 'interiorsGround', 'interiorsUpper',
]

/**
 * The whole build as one paused timeline. One time unit = one stop-to-stop transition,
 * so the timeline runs 0 → 5 and stop N is reached exactly at time N.
 * Each transition plays between ~0.05 and ~0.95 of its unit, so the scene holds still while a text block is read.
 */
export const buildConstructionTimeline = (parts: HouseParts, camera: CameraState, path: CameraPath): gsap.core.Timeline => {
  Object.assign(camera, cameraStateFrom(path.stops[0]))
  DEFERRED.forEach((name) => {
    parts[name].visible = false
  })
  sceneAnimatedState.interiorLights = 0

  const timeline = gsap.timeline({ paused: true, defaults: { ease: 'power2.inOut' } })
  const reveal = (name: keyof HouseParts, at: number) => timeline.set(parts[name], { visible: true }, at)

  // Stop 1 → 2: the setting-out marks sink away, the footings and then the slab rise out of the ground.
  timeline
    .fromTo(parts.terrainMarks.position, { y: 0 }, { y: -1, duration: 0.3, ease: 'power2.in' }, 0.06)
    .fromTo(parts.foundation.position, { y: -1.3 }, { y: 0, duration: 0.42, ease: 'power3.out' }, 0.16)
    .fromTo(parts.slab.position, { y: -0.9 }, { y: 0, duration: 0.4, ease: 'power3.out' }, 0.46)

  // Stop 2 → 3: ground columns and beams, the first-floor slab is cast, then the upper columns and beams.
  reveal('columnsGround', 1.05)
  timeline.fromTo(childScales(parts.columnsGround), { y: HIDDEN }, { y: 1, duration: 0.26, stagger: 0.022, ease: 'power3.out' }, 1.05)
  reveal('beamsGround', 1.3)
  timeline.fromTo(childScales(parts.beamsGround), { x: HIDDEN }, { x: 1, duration: 0.2, stagger: 0.025, ease: 'power2.out' }, 1.3)
  reveal('upperSlab', 1.46)
  timeline.fromTo(parts.upperSlab.position, { y: 1.4 }, { y: 0, duration: 0.22, ease: 'power3.out' }, 1.46)
  reveal('columnsUpper', 1.62)
  timeline.fromTo(childScales(parts.columnsUpper), { y: HIDDEN }, { y: 1, duration: 0.2, stagger: 0.022, ease: 'power3.out' }, 1.62)
  reveal('beamsUpper', 1.78)
  timeline.fromTo(childScales(parts.beamsUpper), { x: HIDDEN }, { x: 1, duration: 0.14, stagger: 0.02, ease: 'power2.out' }, 1.78)

  // Stop 3 → 4: walls rise storey by storey; glazing, door, garage door, balcony glass and the timber screen follow.
  reveal('wallsGround', 2.05)
  timeline.fromTo(childScales(parts.wallsGround), { y: HIDDEN }, { y: 1, duration: 0.3, stagger: 0.03, ease: 'power2.out' }, 2.05)
  reveal('wallsUpper', 2.28)
  timeline.fromTo(childScales(parts.wallsUpper), { y: HIDDEN }, { y: 1, duration: 0.28, stagger: 0.03, ease: 'power2.out' }, 2.28)
  const pop = { x: 1, y: 1, z: 1, duration: 0.16, stagger: 0.018, ease: 'back.out(1.6)' }
  const hidden = { x: HIDDEN, y: HIDDEN, z: HIDDEN }
  reveal('windowsGround', 2.48)
  timeline.fromTo(childScales(parts.windowsGround), hidden, pop, 2.48)
  reveal('windowsUpper', 2.6)
  timeline.fromTo(childScales(parts.windowsUpper), hidden, pop, 2.6)
  reveal('door', 2.6)
  timeline.fromTo(parts.door.scale, { y: HIDDEN }, { y: 1, duration: 0.18, ease: 'power2.out' }, 2.6)
  reveal('garage', 2.64)
  timeline.fromTo(parts.garage.scale, { y: HIDDEN }, { y: 1, duration: 0.2, ease: 'power2.out' }, 2.64)
  reveal('balcony', 2.74)
  timeline.fromTo(parts.balcony.scale, { y: HIDDEN }, { y: 1, duration: 0.14, ease: 'power2.out' }, 2.74)
  reveal('screen', 2.72)
  timeline.fromTo(childScales(parts.screen), { y: HIDDEN }, { y: 1, duration: 0.12, stagger: 0.006, ease: 'power2.out' }, 2.72)

  // Stop 4 → 5: the roof and parapets settle, the interiors are fitted, then the garden, pool, wall and gates.
  reveal('roof', 3.05)
  timeline.fromTo(parts.roof.position, { y: 5 }, { y: 0, duration: 0.38, ease: 'power3.out' }, 3.05)
  reveal('garageParapet', 3.12)
  timeline.fromTo(parts.garageParapet.position, { y: 2 }, { y: 0, duration: 0.25, ease: 'power3.out' }, 3.12)
  reveal('interiorsGround', 3.3)
  reveal('interiorsUpper', 3.3)
  reveal('lawn', 3.36)
  timeline.fromTo(parts.lawn.scale, { x: HIDDEN, z: HIDDEN }, { x: 1, z: 1, duration: 0.3, ease: 'power2.out' }, 3.36)
  reveal('pool', 3.46)
  timeline.fromTo(parts.pool.scale, { y: HIDDEN }, { y: 1, duration: 0.18, ease: 'power2.out' }, 3.46)
  reveal('boundaryWall', 3.5)
  timeline.fromTo(childScales(parts.boundaryWall), { y: HIDDEN }, { y: 1, duration: 0.22, stagger: 0.03, ease: 'power2.out' }, 3.5)
  reveal('garden', 3.58)
  timeline.fromTo(childScales(parts.garden), hidden, { ...pop, duration: 0.2, stagger: 0.012 }, 3.58)
  reveal('gate', 3.78)
  timeline.fromTo(parts.gate.scale, { y: HIDDEN }, { y: 1, duration: 0.14, ease: 'power2.out' }, 3.78)

  // Camera between exterior stops: one slow move per transition.
  for (let stop = 1; stop < path.stops.length - 1; stop += 1) {
    timeline.to(camera, { ...cameraStateFrom(path.stops[stop]), duration: 1, ease: 'sine.inOut' }, stop - 1)
  }

  // Stop 5 → 6: walk up to the door, the door swings open, step through into the living room.
  const lastStop = PHASE_TRANSITIONS - 1
  timeline
    .to(camera, { ...cameraStateFrom(path.doorstep), duration: 0.46, ease: 'power1.inOut' }, lastStop + 0.04)
    .fromTo(parts.doorLeaf.rotation, { y: 0 }, { y: DOOR_OPEN_ANGLE, duration: 0.3, ease: 'power2.inOut' }, lastStop + 0.3)
    .to(camera, { ...cameraStateFrom(path.stops[PHASE_TRANSITIONS]), duration: 0.46, ease: 'power2.inOut' }, lastStop + 0.5)
    .fromTo(sceneAnimatedState, { interiorLights: 0 }, { interiorLights: 1, duration: 0.4 }, lastStop + 0.4)

  // Pin the total length so progress 0–1 maps exactly onto the stops.
  timeline.set({}, {}, PHASE_TRANSITIONS)
  return timeline
}
