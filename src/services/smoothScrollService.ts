import type Lenis from 'lenis'

let activeLenis: Lenis | null = null
let paused = false

export const registerSmoothScroll = (lenis: Lenis | null): void => {
  activeLenis = lenis
  if (lenis && paused) lenis.stop()
}

/** Holds the page still (e.g. under the opening screen). Applies to Lenis even if it registers later. */
export const setScrollPaused = (value: boolean): void => {
  paused = value
  document.documentElement.style.overflow = value ? 'hidden' : ''
  if (!activeLenis) return
  if (value) activeLenis.stop()
  else activeLenis.start()
}

export const scrollToElement = (element: HTMLElement): void => {
  if (activeLenis) {
    activeLenis.scrollTo(element, { duration: 1.6 })
    return
  }
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  element.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
}
