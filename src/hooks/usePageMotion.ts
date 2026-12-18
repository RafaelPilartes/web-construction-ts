import type { RefObject } from 'react'
import { useLocale } from './useLocale'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'
import { useRevealOnce } from './useRevealOnce'
import { useSplitReveal } from './useSplitReveal'
import { useTiltCards } from './useTiltCards'

/**
 * The page-level motion every inner page shares with the home content sections: entrances that fire once
 * ([data-reveal]), titles rising line by line ([data-split]) and cards that lean ([data-tilt]).
 */
export const usePageMotion = (containerRef: RefObject<HTMLElement | null>, refreshKey?: unknown): void => {
  const { locale } = useLocale()
  const reducedMotion = usePrefersReducedMotion()
  useRevealOnce(containerRef, `${locale}:${String(refreshKey)}`)
  useSplitReveal(containerRef, !reducedMotion, locale)
  useTiltCards(containerRef, !reducedMotion)
}
