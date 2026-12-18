import type { OrbitLimits } from '../types/orbitLimits.interface'
import type { OrbitPose } from '../types/orbitPose.interface'
import type { SceneLayout } from '../types/sceneLayout.type'

/** Home pose of the "A tua casa" view: front-right of the house, looking slightly down. */
export const ORBIT_HOME: Record<SceneLayout, OrbitPose> = {
  desktop: { target: [0.5, 2.4, -0.5], azimuth: 0.62, polar: 1.12, radius: 36, fov: 34, shiftX: -0.14, shiftY: 0.04 },
  mobile: { target: [0.5, 2.4, -0.5], azimuth: 0.62, polar: 1.08, radius: 64, fov: 38, shiftX: 0, shiftY: 0.04 },
}

/** Offsets allowed around the home pose. Polar never drops low enough to look from under the ground. */
export const ORBIT_LIMITS: OrbitLimits = {
  minAzimuth: -Math.PI * 0.95,
  maxAzimuth: Math.PI * 0.95,
  minPolar: -0.55,
  maxPolar: 0.2,
  minRadius: 0.62,
  maxRadius: 1.25,
}

/** In the exploded view the camera backs off and looks higher, to fit the lifted storeys. */
export const EXPLODED_RADIUS_FACTOR = 1.18
export const EXPLODED_TARGET_LIFT = 2.4

/** How far each level rises in the exploded view, in metres. */
export const EXPLODE_OFFSETS = { upper: 3.4, roof: 6.8 }
