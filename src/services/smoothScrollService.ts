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

/** Jumps (no animation) to the top of the page: used while the page-transition curtain covers the screen. */
export const jumpToTop = (): void => {
  if (activeLenis) activeLenis.scrollTo(0, { immediate: true, force: true })
  window.scrollTo(0, 0)
}

/** Scrolls to an element by id, leaving room for the fixed header. */
export const scrollToId = (id: string, immediate = false): void => {
  const element = document.getElementById(id)
  if (!element) return
  if (activeLenis) {
    activeLenis.scrollTo(element, { offset: -88, immediate, duration: 1.2 })
    return
  }
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const top = element.getBoundingClientRect().top + window.scrollY - 88
  window.scrollTo({ top, behavior: immediate || reducedMotion ? 'auto' : 'smooth' })
}
