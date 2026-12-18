import { COARSE_POINTER_QUERY, MOBILE_LAYOUT_QUERY } from '../constants/mediaQueries.constant'
import type { DeviceTier } from '../types/deviceTier.type'

/** Phones, touch tablets and low-core machines get the lighter scene. */
export const detectDeviceTier = (): DeviceTier => {
  const smallScreen = window.matchMedia(MOBILE_LAYOUT_QUERY).matches
  const coarsePointer = window.matchMedia(COARSE_POINTER_QUERY).matches
  const fewCores = (navigator.hardwareConcurrency ?? 8) <= 4
  return smallScreen || coarsePointer || fewCores ? 'low' : 'high'
}
