import type { RefObject } from 'react'
import { gsap, SplitText, useGSAP } from '../services/gsapSetup'

/**
 * Titles marked [data-split="lines"] rise line by line out of a mask as they scroll in;
 * [data-split="chars"] does the same letter by letter. Fires once. Off for reduced motion.
 * Split elements must be keyed by their text in React, so a language switch remounts them instead of patching split DOM.
 */
export const useSplitReveal = (containerRef: RefObject<HTMLElement | null>, enabled: boolean, dependency: unknown): void => {
  useGSAP(
    () => {
      if (!enabled || !containerRef.current) return
      const targets = gsap.utils.toArray<HTMLElement>('[data-split]', containerRef.current)
      targets.forEach((element) => {
        const byChars = element.dataset.split === 'chars'
        SplitText.create(element, {
          type: byChars ? 'words,chars' : 'lines',
          mask: byChars ? 'chars' : 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(byChars ? self.chars : self.lines, {
              yPercent: 110,
              duration: byChars ? 0.7 : 0.85,
              ease: 'expo.out',
              stagger: byChars ? 0.025 : 0.09,
              scrollTrigger: { trigger: element, start: 'top 86%', once: true },
            }),
        })
      })
    },
    { scope: containerRef, dependencies: [enabled, dependency], revertOnUpdate: true },
  )
}
