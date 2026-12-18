import type { Vec3Tuple } from './vec3.type'

export interface CameraKeyframe {
  position: Vec3Tuple
  target: Vec3Tuple
  fov: number
  /** Horizontal view shift as a fraction of the viewport width (negative moves the subject right). */
  shiftX: number
  /** Vertical view shift as a fraction of the viewport height (positive moves the subject up). */
  shiftY: number
}
