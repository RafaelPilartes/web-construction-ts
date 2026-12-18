import type { Vec3Tuple } from './vec3.type'

/** Camera around a target, in spherical coordinates (angles in radians). */
export interface OrbitPose {
  target: Vec3Tuple
  azimuth: number
  polar: number
  radius: number
  fov: number
  shiftX: number
  shiftY: number
}
