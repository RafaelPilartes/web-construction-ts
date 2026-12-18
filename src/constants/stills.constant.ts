import type { SceneLayout } from '../types/sceneLayout.type'

/** Still frames of the scene, one per stop, produced by scripts/capture-stills.mjs. */
export const stillPath = (layout: SceneLayout, stopNumber: number): string => `/stills/${layout}/phase-${stopNumber}.jpg`

/** Loading poster: stop 1 framed exactly like the live scene, text space included. */
export const posterPath = (layout: SceneLayout): string => `/stills/${layout}/poster.jpg`

export const STILL_SIZES: Record<SceneLayout, { width: number; height: number }> = {
  desktop: { width: 1600, height: 1000 },
  mobile: { width: 780, height: 1040 },
}

export interface ShowcaseStillOptions {
  facade: string
  night: boolean
  exploded: boolean
}

/** Still of the "A tua casa" view for one combination of options (reduced motion and no WebGL). */
export const showcaseStillPath = (layout: SceneLayout, { facade, night, exploded }: ShowcaseStillOptions): string =>
  `/stills/${layout}/showcase-${facade}-${night ? 'night' : 'day'}-${exploded ? 'exploded' : 'assembled'}.jpg`

/** Concept images for the example projects, rendered from the scene. */
export const workImagePath = (number: number): string => `/works/work-${number}.jpg`
export const WORK_IMAGE_SIZE = { width: 1200, height: 900 }

/** The finished house. Small in the process section; GSAP Flip carries it into the works strip as the cover. */
export const HOUSE_COVER_SRC = stillPath('desktop', 5)
