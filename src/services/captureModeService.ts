import { FACADE_FINISHES } from '../constants/facadeFinishes.constant'
import { PHASE_COUNT } from '../constants/phases.constant'
import type { FacadeFinish } from '../types/facadeFinish.type'
import type { SceneLayout } from '../types/sceneLayout.type'

export interface ShowcaseCapture {
  facade: FacadeFinish
  night: boolean
  exploded: boolean
  azimuth: number
  polar: number
  zoom: number
}

export interface CaptureMode {
  /** Build stop 0–5, or null for the "A tua casa" view. */
  stopIndex: number | null
  layout: SceneLayout
  /** `page` keeps the shift that leaves room for the text (loading poster); default centres the model. */
  centered: boolean
  showcase: ShowcaseCapture | null
}

const numberParam = (params: URLSearchParams, name: string, fallback: number) => {
  const value = Number(params.get(name))
  return params.has(name) && Number.isFinite(value) ? value : fallback
}

/**
 * Scene-only views for scripts/capture-stills.mjs:
 * - `?capture=<1-6>&layout=desktop|mobile[&framing=page]`: a build stop.
 * - `?capture=showcase&layout=…&facade=cal|laterite|betao&night=0|1&exploded=0|1[&azimuth&polar&zoom]`: "A tua casa".
 */
export const readCaptureMode = (): CaptureMode | null => {
  const params = new URLSearchParams(window.location.search)
  const capture = params.get('capture')
  if (!capture) return null
  const layout: SceneLayout = params.get('layout') === 'mobile' ? 'mobile' : 'desktop'
  const centered = params.get('framing') !== 'page'

  if (capture === 'showcase') {
    const facadeParam = params.get('facade')
    const facade = (FACADE_FINISHES as readonly string[]).includes(facadeParam ?? '') ? (facadeParam as FacadeFinish) : 'cal'
    return {
      stopIndex: null,
      layout,
      centered,
      showcase: {
        facade,
        night: params.get('night') === '1',
        exploded: params.get('exploded') === '1',
        azimuth: numberParam(params, 'azimuth', 0),
        polar: numberParam(params, 'polar', 0),
        zoom: numberParam(params, 'zoom', 1),
      },
    }
  }

  const stop = Number(capture)
  if (!Number.isInteger(stop) || stop < 1 || stop > PHASE_COUNT) return null
  return { stopIndex: stop - 1, layout, centered, showcase: null }
}
