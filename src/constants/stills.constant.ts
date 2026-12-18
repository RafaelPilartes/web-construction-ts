import type { SceneLayout } from '../types/sceneLayout.type'

/** Still frames of the scene, one per stop, produced by scripts/capture-stills.mjs. */
export const stillPath = (layout: SceneLayout, stopNumber: number): string => `/stills/${layout}/phase-${stopNumber}.jpg`

/** Loading poster: stop 1 framed exactly like the live scene, text space included. */
export const posterPath = (layout: SceneLayout): string => `/stills/${layout}/poster.jpg`

export const STILL_SIZES: Record<SceneLayout, { width: number; height: number }> = {
  desktop: { width: 1600, height: 1000 },
  mobile: { width: 780, height: 1040 },
}
