import type { CameraKeyframe } from '../types/cameraKeyframe.interface'
import type { SceneLayout } from '../types/sceneLayout.type'
import type { Vec3Tuple } from '../types/vec3.type'
import { DOOR_CENTER_X } from './houseLayout.constant'

/** One keyframe per stop, plus the doorstep waypoint used between stops 5 and 6 (and on the way back out). */
export interface CameraPath {
  stops: CameraKeyframe[]
  doorstep: CameraKeyframe
}

const scaled = (position: Vec3Tuple, target: Vec3Tuple, factor: number): Vec3Tuple => [
  target[0] + (position[0] - target[0]) * factor,
  target[1] + (position[1] - target[1]) * factor,
  target[2] + (position[2] - target[2]) * factor,
]

const EXTERIOR: { position: Vec3Tuple; target: Vec3Tuple }[] = [
  { position: [20, 17, 27], target: [-0.5, 0, 0] },
  { position: [23, 14, 23], target: [0, 0.6, 0] },
  { position: [25, 12.5, 17], target: [0, 3, 0] },
  { position: [19, 10, 26], target: [0.5, 3, 0.5] },
  { position: [-24, 13.5, 31], target: [1.8, 3, -0.5] },
]

const INTERIOR_TARGET: Vec3Tuple = [-3, 1.05, -4.2]

const DESKTOP: CameraPath = {
  stops: [
    ...EXTERIOR.map(({ position, target }) => ({ position, target, fov: 32, shiftX: -0.2, shiftY: 0 })),
    { position: [DOOR_CENTER_X - 0.1, 1.5, 2.4], target: INTERIOR_TARGET, fov: 58, shiftX: -0.1, shiftY: 0 },
  ],
  doorstep: { position: [DOOR_CENTER_X, 1.6, 8.3], target: [DOOR_CENTER_X, 1.5, 0], fov: 42, shiftX: -0.06, shiftY: 0 },
}

const MOBILE: CameraPath = {
  stops: [
    ...EXTERIOR.map(({ position, target }) => ({ position: scaled(position, target, 1.55), target, fov: 36, shiftX: 0, shiftY: 0.17 })),
    { position: [DOOR_CENTER_X - 0.1, 1.5, 2.7], target: INTERIOR_TARGET, fov: 76, shiftX: 0, shiftY: 0.14 },
  ],
  doorstep: { position: [DOOR_CENTER_X, 1.6, 8.4], target: [DOOR_CENTER_X, 1.45, 0], fov: 52, shiftX: 0, shiftY: 0.12 },
}

export const CAMERA_PATHS: Record<SceneLayout, CameraPath> = {
  desktop: DESKTOP,
  mobile: MOBILE,
}
