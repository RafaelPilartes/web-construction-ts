import { PHASE_COUNT } from '../constants/phases.constant'
import type { SceneLayout } from '../types/sceneLayout.type'

export interface CaptureMode {
  stopIndex: number
  layout: SceneLayout
  /** `page` keeps the shift that leaves room for the text (loading poster); default centres the model. */
  centered: boolean
}

/**
 * `?capture=<1-6>&layout=desktop|mobile` renders only the scene, frozen at that stop.
 * Used by scripts/capture-stills.mjs to produce the reduced-motion images.
 */
export const readCaptureMode = (): CaptureMode | null => {
  const params = new URLSearchParams(window.location.search)
  const stop = Number(params.get('capture'))
  if (!Number.isInteger(stop) || stop < 1 || stop > PHASE_COUNT) return null
  const layout: SceneLayout = params.get('layout') === 'mobile' ? 'mobile' : 'desktop'
  return { stopIndex: stop - 1, layout, centered: params.get('framing') !== 'page' }
}
