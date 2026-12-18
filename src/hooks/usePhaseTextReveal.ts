import type { RefObject } from 'react'
import { gsap, useGSAP } from '../services/gsapSetup'

/**
 * Each phase text fades and rises in as its section arrives and fades out as it leaves.
 * The first block starts visible (it is the hero). The last one leaves too, making way for "A tua casa".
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
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        })
        // The section is centred at progress 0.5 of this range: in 0–0.35, hold to 0.52, out 0.52–0.68, then
        // nothing. The text is gone before it can reach the fixed header (at 0.68 its top is just off screen),
        // so the header never sits on top of a half-visible stop.
        if (isFirst) {
          timeline.to(block, { autoAlpha: 1, duration: 0.52 })
        } else {
          timeline.fromTo(block, { autoAlpha: 0, y: 48 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power2.out' })
          timeline.to(block, { autoAlpha: 1, duration: 0.17 })
        }
        timeline.to(block, { autoAlpha: 0, y: -40, duration: 0.16, ease: 'power2.in' })
        timeline.to(block, { autoAlpha: 0, duration: 0.32 })
      })
    },
    { scope: containerRef, dependencies: [enabled], revertOnUpdate: true },
  )
}
