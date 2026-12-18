import { useCallback, useMemo, useRef, useState } from 'react'
import { PHASE_IDS } from '../constants/phases.constant'
import { useActivePhase } from '../hooks/useActivePhase'
import { useContentMotion } from '../hooks/useContentMotion'
import { useHeroReveal } from '../hooks/useHeroReveal'
import { useSplitReveal } from '../hooks/useSplitReveal'
import { useTiltCards } from '../hooks/useTiltCards'
import { useLenisScroll } from '../hooks/useLenisScroll'
import { useLocale } from '../hooks/useLocale'
import { usePhaseTextReveal } from '../hooks/usePhaseTextReveal'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { useRevealOnce } from '../hooks/useRevealOnce'
import { useSceneLayout } from '../hooks/useSceneLayout'
import { useSceneScrollDriver } from '../hooks/useSceneScrollDriver'
import { useShowcaseScroll } from '../hooks/useShowcaseScroll'
import { detectDeviceTier } from '../services/deviceTierService'
import { scrollToElement } from '../services/smoothScrollService'
import { isWebGLAvailable } from '../services/webglSupportService'
import type { PhaseViewModel } from '../types/phaseViewModel.interface'

export const useHomeViewModel = () => {
  const { copy, locale, setLocale } = useLocale()
  const reducedMotion = usePrefersReducedMotion()
  const layout = useSceneLayout()
  const [tier] = useState(detectDeviceTier)
  const [webglAvailable] = useState(isWebGLAvailable)

  /** Animated mode: fixed 3D scene driven by scroll. Otherwise: stacked still images, no motion. */
  const animated = webglAvailable && !reducedMotion

  const phasesRef = useRef<HTMLDivElement>(null)
  const showcaseRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const mainRef = useRef<HTMLElement>(null)
  const [introDone, setIntroDone] = useState(false)
  const finishIntro = useCallback(() => setIntroDone(true), [])
  useLenisScroll(animated)
  useSceneScrollDriver(phasesRef, animated)
  usePhaseTextReveal(phasesRef, animated)
  const { activeIndex: activePhaseIndex, inPhases } = useActivePhase(phasesRef)
  const { sceneActive } = useShowcaseScroll(showcaseRef, animated)
  useRevealOnce(contentRef)
  // Content motion is created after the build and showcase triggers, so ScrollTrigger refreshes in page order.
  useContentMotion(contentRef, animated, reducedMotion)
  useSplitReveal(mainRef, !reducedMotion, locale)
  useHeroReveal(phasesRef, introDone, animated, locale)
  useTiltCards(contentRef, !reducedMotion)

  const phases = useMemo<PhaseViewModel[]>(
    () => PHASE_IDS.map((id, index) => ({ id, index, number: index + 1, copy: copy.phases[id] })),
    [copy],
  )

  const selectPhase = useCallback((index: number) => {
    const section = phasesRef.current?.querySelectorAll<HTMLElement>('[data-phase-section]')[index]
    if (section) scrollToElement(section)
  }, [])

  return {
    copy,
    locale,
    setLocale,
    layout,
    tier,
    animated,
    phases,
    phasesRef,
    showcaseRef,
    contentRef,
    mainRef,
    introDone,
    finishIntro,
    reducedMotion,
    activePhaseIndex,
    inPhases,
    sceneActive,
    selectPhase,
  }
}
