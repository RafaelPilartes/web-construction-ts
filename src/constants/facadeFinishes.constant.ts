import type { FacadeFinish } from '../types/facadeFinish.type'

export const FACADE_FINISHES: readonly FacadeFinish[] = ['cal', 'laterite', 'betao'] as const

/** Render colours for the facade, taken from the brand palette and softened for large surfaces. */
export const FACADE_COLORS: Record<FacadeFinish, string> = {
  cal: '#f1ece4',
  laterite: '#c0714b',
  betao: '#a09a90',
}

export const DEFAULT_FACADE_FINISH: FacadeFinish = 'cal'
