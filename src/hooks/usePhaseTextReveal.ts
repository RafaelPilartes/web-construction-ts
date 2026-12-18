import type { RefObject } from 'react'
import { gsap, useGSAP } from '../services/gsapSetup'

/**
 * Each phase text fades and rises in as its section arrives and fades out as it leaves.
 * The first block starts visible (it is the hero) and the last one stays.
 */
export const usePhaseTextReveal = (containerRef: RefObject<HTMLElement | null>, enabled: boolean): void => {
  useGSAP(
    () => {
      if (!enabled || !containerRef.current) return
      const blocks = gsap.utils.toArray<HTMLElement>('[data-phase-text]', containerRef.current)
      blocks.forEach((block, index) => {
        const section = block.closest('section')
        if (!section) return
        const isFirst = index === 0
        const isLast = index === blocks.length - 1
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        })
        // The section is centred at progress 0.5 of this range: in 0–0.35, hold, out 0.65–1.
        if (isFirst) {
          timeline.to(block, { autoAlpha: 1, duration: 0.65 })
        } else {
          timeline.fromTo(block, { autoAlpha: 0, y: 48 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power2.out' })
          timeline.to(block, { autoAlpha: 1, duration: 0.3 })
        }
        if (isLast) {
          timeline.to(block, { autoAlpha: 1, duration: 0.35 })
        } else {
          timeline.to(block, { autoAlpha: 0, y: -40, duration: 0.35, ease: 'power2.in' })
        }
      })
    },
    { scope: containerRef, dependencies: [enabled], revertOnUpdate: true },
  )
}
