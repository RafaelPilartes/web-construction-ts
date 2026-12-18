import { useEffect, type RefObject } from 'react'

/**
 * Marks every [data-reveal] element inside the container with data-visible the first time it scrolls into view.
 * Pass a `refreshKey` that changes when new [data-reveal] elements appear (e.g. after filtering).
 * The motion itself lives in CSS (index.css) and is switched off for prefers-reduced-motion.
 */
export const useRevealOnce = (containerRef: RefObject<HTMLElement | null>, refreshKey?: unknown): void => {
  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const targets = container.querySelectorAll<HTMLElement>('[data-reveal]:not([data-visible])')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.setAttribute('data-visible', '')
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [containerRef, refreshKey])
}
