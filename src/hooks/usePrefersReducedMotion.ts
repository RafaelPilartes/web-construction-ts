import { REDUCED_MOTION_QUERY } from '../constants/mediaQueries.constant'
import { useMediaQuery } from './useMediaQuery'

export const usePrefersReducedMotion = (): boolean => useMediaQuery(REDUCED_MOTION_QUERY)
