import type { RefObject } from 'react'
import { gsap, useGSAP } from '../services/gsapSetup'
import { sceneProgressTarget, setSceneProgress } from '../services/sceneProgressService'

/** Scrubs the shared scene progress from 0 to 1 across the phases container. */
export const useSceneScrollDriver = (containerRef: RefObject<HTMLElement | null>, enabled: boolean): void => {
  useGSAP(
    () => {
      if (!enabled || !containerRef.current) return
      setSceneProgress(0)
      gsap.to(sceneProgressTarget, {
        value: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.9,
        },
      })
    },
    { dependencies: [enabled], revertOnUpdate: true },
  )
}
