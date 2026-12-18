import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { gsap } from '../../services/gsapSetup'

interface ScrollBandProps {
  items: readonly string[]
  /** 1 slides left as you scroll down, -1 slides right. */
  direction?: 1 | -1
  tone?: 'grafite' | 'laterite' | 'outline' | 'cal'
  className?: string
}

/**
 * A band of big words that runs sideways with the scroll and stops when the scroll stops, set between sections
 * so the eye is already moving when the next one arrives. Between the words sits a small threshold stone.
 *
 * Its position is read from the band's place on screen every frame and eased with quickTo, rather than tied to
 * a ScrollTrigger, so the pinned sections of the home page can never shift its start. Decorative: hidden from
 * screen readers. Reduced motion: still.
 */
export function ScrollBand({ items, direction = 1, tone = 'grafite', className = '' }: ScrollBandProps) {
  const root = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const band = root.current
    const row = track.current
    if (!band || !row || reducedMotion) return
    const setX = gsap.quickTo(row, 'x', { duration: 0.6, ease: 'power3.out' })
    let frame = 0
    const update = () => {
      frame = 0
      const rect = band.getBoundingClientRect()
      const viewport = window.innerHeight
      if (rect.bottom < -200 || rect.top > viewport + 200) return
      // 0 when the band enters at the bottom, 1 when it leaves at the top.
      const progress = Math.min(1, Math.max(0, (viewport - rect.top) / (viewport + rect.height)))
      const distance = row.scrollWidth / 3
      setX(direction === 1 ? -progress * distance : -(1 - progress) * distance)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    gsap.set(row, { x: direction === 1 ? 0 : -row.scrollWidth / 3 })
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [direction, reducedMotion, items])

  const row = [...items, ...items, ...items]
  return (
    <div ref={root} className={`scroll-band scroll-band--${tone} ${className}`} aria-hidden="true">
      <div ref={track} className="scroll-band__track">
        {row.map((item, index) => (
          <span key={index} className="scroll-band__item">
            {item}
            <span className="scroll-band__stone" />
          </span>
        ))}
      </div>
    </div>
  )
}
