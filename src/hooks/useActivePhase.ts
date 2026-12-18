import { useState, type RefObject } from 'react'
import { ScrollTrigger, useGSAP } from '../services/gsapSetup'

interface ActivePhase {
  /** Index of the phase section crossing the middle of the viewport. */
  activeIndex: number
  /** True while any phase section is on screen. */
  inPhases: boolean
}

export const useActivePhase = (containerRef: RefObject<HTMLElement | null>): ActivePhase => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [inPhases, setInPhases] = useState(true)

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
      // Starts before scroll 0, so the trigger is active on load; onRefresh syncs the state after resizes and jumps.
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom 40%',
        onToggle: (self) => setInPhases(self.isActive),
        onRefresh: (self) => setInPhases(self.isActive),
      })
    },
    { scope: containerRef },
  )

  return { activeIndex, inPhases }
}
