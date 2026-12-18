import Lenis from 'lenis'
import { useEffect } from 'react'
import { gsap, ScrollTrigger } from '../services/gsapSetup'
import { registerSmoothScroll } from '../services/smoothScrollService'

/** Smooth wheel scrolling kept in sync with ScrollTrigger. Touch keeps native scrolling. */
export const useLenisScroll = (enabled: boolean): void => {
  useEffect(() => {
    if (!enabled) return
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9, anchors: { offset: -72 } })
    const tick = (time: number) => lenis.raf(time * 1000)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    registerSmoothScroll(lenis)
    return () => {
      registerSmoothScroll(null)
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [enabled])
}
