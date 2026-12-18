import { useEffect, type RefObject } from 'react'

const MAX_TILT_DEG = 6

/**
 * Cards marked [data-tilt] lean towards the pointer and carry a glare that follows it.
 * Only on devices that really hover, and never with reduced motion. The look lives in CSS (.tilt-card).
 */
export const useTiltCards = (containerRef: RefObject<HTMLElement | null>, enabled: boolean): void => {
  useEffect(() => {
    const container = containerRef.current
    if (!enabled || !container) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const onMove = (event: PointerEvent) => {
      const card = (event.target as HTMLElement).closest<HTMLElement>('[data-tilt]')
      if (!card) return
      const rect = card.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width
      const y = (event.clientY - rect.top) / rect.height
      card.style.setProperty('--tilt-x', `${(0.5 - y) * MAX_TILT_DEG * 2}deg`)
      card.style.setProperty('--tilt-y', `${(x - 0.5) * MAX_TILT_DEG * 2}deg`)
      card.style.setProperty('--glare-x', `${x * 100}%`)
      card.style.setProperty('--glare-y', `${y * 100}%`)
      card.dataset.tilting = ''
    }

    const onLeave = (event: PointerEvent) => {
      const card = (event.target as HTMLElement).closest<HTMLElement>('[data-tilt]')
      if (!card || card.contains(event.relatedTarget as Node | null)) return
      card.style.setProperty('--tilt-x', '0deg')
      card.style.setProperty('--tilt-y', '0deg')
      delete card.dataset.tilting
    }

    container.addEventListener('pointermove', onMove)
    container.addEventListener('pointerout', onLeave)
    return () => {
      container.removeEventListener('pointermove', onMove)
      container.removeEventListener('pointerout', onLeave)
    }
  }, [containerRef, enabled])
}
