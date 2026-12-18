import type Lenis from 'lenis'

let activeLenis: Lenis | null = null

export const registerSmoothScroll = (lenis: Lenis | null): void => {
  activeLenis = lenis
}

export const scrollToElement = (element: HTMLElement): void => {
  if (activeLenis) {
    activeLenis.scrollTo(element, { duration: 1.6 })
    return
  }
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  element.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
}
