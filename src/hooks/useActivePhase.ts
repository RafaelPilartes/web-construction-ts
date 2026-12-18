import { useState, type RefObject } from 'react'
import { ScrollTrigger, useGSAP } from '../services/gsapSetup'

/** Index of the phase section that currently crosses the middle of the viewport. */
export const useActivePhase = (containerRef: RefObject<HTMLElement | null>): number => {
  const [activeIndex, setActiveIndex] = useState(0)

  useGSAP(
    () => {
      if (!containerRef.current) return
      const sections = Array.from(containerRef.current.querySelectorAll<HTMLElement>('[data-phase-section]'))
      sections.forEach((section, index) => {
        ScrollTrigger.create({
          trigger: section,
          start: 'top center',
          end: 'bottom center',
          onToggle: (self) => {
            if (self.isActive) setActiveIndex(index)
          },
        })
      })
    },
    { scope: containerRef },
  )

  return activeIndex
}
