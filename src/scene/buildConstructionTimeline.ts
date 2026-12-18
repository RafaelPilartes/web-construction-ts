import gsap from 'gsap'
import type { Object3D } from 'three'
import { PHASE_TRANSITIONS } from '../constants/phases.constant'
import type { CameraKeyframe } from '../types/cameraKeyframe.interface'
import type { CameraState } from '../types/cameraState.interface'
import type { HouseParts } from '../types/houseParts.interface'

interface CameraPath {
  stops: CameraKeyframe[]
  doorstep: CameraKeyframe
}

const HIDDEN_SCALE = 0.001
const DOOR_OPEN_ANGLE = 1.8
const LAMP_INTENSITY = 3.2
const FILL_INTENSITY = 7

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

/**
 * The whole build as one paused timeline. One time unit = one stop-to-stop transition,
 * so the timeline runs 0 → 5 and stop N is reached exactly at time N.
 * Each transition plays between ~0.1 and ~0.9 of its unit, so the scene holds still while a text block is read.
 */
export const buildConstructionTimeline = (parts: HouseParts, camera: CameraState, path: CameraPath): gsap.core.Timeline => {
  Object.assign(camera, cameraStateFrom(path.stops[0]))
  // Hidden until their phase: at scale ~0 they would still draw as slivers on the slab.
  const deferred = [parts.columns, parts.beams, parts.walls, parts.windows, parts.door, parts.roof, parts.livingRoom]
  deferred.forEach((part) => {
    part.visible = false
  })
  parts.interiorLights.forEach((light) => {
    light.intensity = 0
  })

  const timeline = gsap.timeline({ paused: true, defaults: { ease: 'power2.inOut' } })

  // Stop 1 → 2: the setting-out marks sink away, the footings and then the slab rise out of the ground.
  timeline
    .fromTo(parts.terrainMarks.position, { y: 0 }, { y: -0.9, duration: 0.3, ease: 'power2.in' }, 0.08)
    .fromTo(parts.foundation.position, { y: -1.1 }, { y: 0, duration: 0.42, ease: 'power3.out' }, 0.18)
    .fromTo(parts.slab.position, { y: -0.75 }, { y: 0, duration: 0.38, ease: 'power3.out' }, 0.48)

  // Stop 2 → 3: columns grow from the slab, then the beams stretch across their tops.
  timeline
    .set(parts.columns, { visible: true }, 1.1)
    .set(parts.beams, { visible: true }, 1.5)
    .fromTo(childScales(parts.columns), { y: HIDDEN_SCALE }, { y: 1, duration: 0.34, stagger: 0.05, ease: 'power3.out' }, 1.1)
    .fromTo(childScales(parts.beams), { x: HIDDEN_SCALE }, { x: 1, duration: 0.32, stagger: 0.05, ease: 'power2.out' }, 1.5)

  // Stop 3 → 4: the walls rise course by course; windows and the door drop into their openings.
  timeline
    .set(parts.walls, { visible: true }, 2.1)
    .set(parts.windows, { visible: true }, 2.6)
    .set(parts.door, { visible: true }, 2.62)
    .fromTo(childScales(parts.walls), { y: HIDDEN_SCALE }, { y: 1, duration: 0.42, stagger: 0.06, ease: 'power2.out' }, 2.1)
    .fromTo(
      childScales(parts.windows),
      { x: HIDDEN_SCALE, y: HIDDEN_SCALE, z: HIDDEN_SCALE },
      { x: 1, y: 1, z: 1, duration: 0.2, stagger: 0.025, ease: 'back.out(1.6)' },
      2.6,
    )
    .fromTo(parts.door.scale, { y: HIDDEN_SCALE }, { y: 1, duration: 0.22, ease: 'power2.out' }, 2.62)

  // Stop 4 → 5: the roof comes down from above and settles; the room is furnished under it.
  timeline
    .set(parts.roof, { visible: true }, 3.08)
    .fromTo(parts.roof.position, { y: 6 }, { y: 0, duration: 0.62, ease: 'power3.out' }, 3.08)
    .set(parts.livingRoom, { visible: true }, 3.6)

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

  const [lampLight, fillLight] = parts.interiorLights
  if (lampLight) timeline.fromTo(lampLight, { intensity: 0 }, { intensity: LAMP_INTENSITY, duration: 0.4 }, lastStop + 0.4)
  if (fillLight) timeline.fromTo(fillLight, { intensity: 0 }, { intensity: FILL_INTENSITY, duration: 0.4 }, lastStop + 0.4)

  // Pin the total length so progress 0–1 maps exactly onto the stops.
  timeline.set({}, {}, PHASE_TRANSITIONS)
  return timeline
}
