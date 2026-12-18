import { DEFAULT_FACADE_FINISH } from '../constants/facadeFinishes.constant'
import type { FacadeFinish } from '../types/facadeFinish.type'

/**
 * Shared, mutable state for the "A tua casa" section. The DOM writes targets and the scene eases towards them
 * each frame, so nothing here causes React renders and the 3D code stays out of the main bundle.
 */
export const showcaseStore = {
  /** 0 = inside the living room (end of the walk), 1 = orbit view of the finished house. */
  exitProgress: 0,
  /** Orbit targets set by drag, keys and zoom buttons (angles in radians, offsets from the home pose). */
  azimuthOffset: 0,
  polarOffset: 0,
  zoom: 1,
  facade: DEFAULT_FACADE_FINISH as FacadeFinish,
  /** Targets, 0–1. */
  night: 0,
  exploded: 0,
}

export const resetShowcaseView = (): void => {
  showcaseStore.azimuthOffset = 0
  showcaseStore.polarOffset = 0
  showcaseStore.zoom = 1
}
