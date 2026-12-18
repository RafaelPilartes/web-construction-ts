import { useState, type RefObject } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../services/gsapSetup'
import { showcaseStore } from '../services/showcaseStore'

/**
 * While "A tua casa" scrolls in, the camera walks back out of the living room and rises to the orbit view.
 * Once the section has scrolled past, the opaque page covers the scene and rendering pauses.
 */
export const useShowcaseScroll = (sectionRef: RefObject<HTMLElement | null>, enabled: boolean): { sceneActive: boolean } => {
  const [sceneActive, setSceneActive] = useState(true)

  useGSAP(
    () => {
      if (!enabled || !sectionRef.current) return
      showcaseStore.exitProgress = 0
      gsap.to(showcaseStore, {
        exitProgress: 1,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'top top', scrub: 0.9 },
      })
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'bottom top',
        onEnter: () => setSceneActive(false),
        onLeaveBack: () => setSceneActive(true),
      })
    },
    { dependencies: [enabled], revertOnUpdate: true },
  )

  return { sceneActive }
}
