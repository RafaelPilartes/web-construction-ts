import type { RefObject } from 'react'
import { gsap, SplitText, useGSAP } from '../services/gsapSetup'

/** The opening title rises line by line once the intro has lifted (or straight away when the intro is skipped). */
export const useHeroReveal = (containerRef: RefObject<HTMLElement | null>, ready: boolean, enabled: boolean, dependency: unknown): void => {
  useGSAP(
    () => {
      if (!enabled || !containerRef.current) return
      const title = containerRef.current.querySelector<HTMLElement>('[data-hero-split]')
      if (!title) return
      if (!ready) {
        gsap.set(title, { autoAlpha: 0 })
        return
      }
      gsap.set(title, { autoAlpha: 1 })
      SplitText.create(title, {
        type: 'lines',
        mask: 'lines',
        autoSplit: true,
        onSplit: (self) => gsap.from(self.lines, { yPercent: 110, duration: 0.95, ease: 'expo.out', stagger: 0.1 }),
      })
    },
    { scope: containerRef, dependencies: [ready, enabled, dependency], revertOnUpdate: true },
  )
}
