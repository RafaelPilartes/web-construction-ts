import type { CameraKeyframe } from '../types/cameraKeyframe.interface'
import type { SceneLayout } from '../types/sceneLayout.type'
import { DOOR_CENTER_X } from './houseLayout.constant'

/** One keyframe per stop, plus the doorstep waypoint used between stops 5 and 6. */
interface CameraPath {
  stops: CameraKeyframe[]
  doorstep: CameraKeyframe
}

const DESKTOP: CameraPath = {
  stops: [
    { position: [14, 12, 17.5], target: [0, 0.2, 0], fov: 32, shiftX: -0.2, shiftY: 0 },
    { position: [16.5, 10, 14.5], target: [0, 0.5, 0], fov: 32, shiftX: -0.2, shiftY: 0 },
    { position: [19.5, 9.5, 13], target: [0.3, 1.3, 0.3], fov: 32, shiftX: -0.2, shiftY: 0 },
    { position: [15, 7.5, 19.5], target: [0.5, 1.5, 0], fov: 32, shiftX: -0.2, shiftY: 0 },
    { position: [-10.5, 6.8, 21], target: [1, 1.9, 0], fov: 32, shiftX: -0.2, shiftY: 0 },
    { position: [DOOR_CENTER_X - 0.05, 1.5, 1.7], target: [-1.7, 0.95, -3.2], fov: 58, shiftX: -0.1, shiftY: 0 },
  ],
  doorstep: { position: [DOOR_CENTER_X, 1.55, 8.5], target: [DOOR_CENTER_X, 1.35, 0], fov: 40, shiftX: -0.06, shiftY: 0 },
}

const MOBILE: CameraPath = {
  stops: [
    { position: [19, 17, 25], target: [0, 0.6, 0], fov: 36, shiftX: 0, shiftY: 0.17 },
    { position: [22, 14, 21], target: [0, 0.9, 0], fov: 36, shiftX: 0, shiftY: 0.17 },
    { position: [24, 12, 16], target: [0, 1.4, 0], fov: 36, shiftX: 0, shiftY: 0.17 },
    { position: [17, 10, 24], target: [0, 1.6, 0], fov: 36, shiftX: 0, shiftY: 0.17 },
    { position: [-12, 9, 26], target: [0, 2, 0], fov: 36, shiftX: 0, shiftY: 0.17 },
    { position: [DOOR_CENTER_X, 1.5, 2.2], target: [-1.8, 1.0, -3.2], fov: 74, shiftX: 0, shiftY: 0.14 },
  ],
  doorstep: { position: [DOOR_CENTER_X, 1.6, 11], target: [DOOR_CENTER_X, 1.4, 0], fov: 48, shiftX: 0, shiftY: 0.12 },
}

export const CAMERA_PATHS: Record<SceneLayout, CameraPath> = {
  desktop: DESKTOP,
  mobile: MOBILE,
}
