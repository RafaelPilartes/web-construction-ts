import { useEffect, useRef } from 'react'
import { useLocale } from '../../hooks/useLocale'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { gsap } from '../../services/gsapSetup'

interface StatCounterProps {
  value: number
  suffix?: string
  className?: string
}

/**
 * A number that runs up from zero the first time it scrolls into view. The final value is in the HTML from the
 * start (for screen readers and reduced motion); only the visible digits are animated.
 */
export function StatCounter({ value, suffix = '', className = '' }: StatCounterProps) {
  const { locale } = useLocale()
  const reducedMotion = usePrefersReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const format = (number: number) => new Intl.NumberFormat(locale === 'pt' ? 'pt-PT' : 'en-GB').format(Math.round(number))

  // An IntersectionObserver rather than a ScrollTrigger: counters can sit below pinned sections created later,
  // which would shift a ScrollTrigger's start.
  useEffect(() => {
    const element = ref.current
    if (!element || reducedMotion) return
    const counter = { value: 0 }
    element.textContent = format(0)
    let tween: gsap.core.Tween | undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        tween = gsap.to(counter, {
          value,
          duration: 1.6,
          ease: 'power2.out',
          onUpdate: () => {
            element.textContent = format(counter.value)
          },
        })
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    observer.observe(element)
    return () => {
      observer.disconnect()
      tween?.kill()
      element.textContent = format(value)
    }
    // format depends only on locale.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, locale, reducedMotion])

  return (
    <span className={`tabular-nums ${className}`}>
      <span ref={ref} aria-hidden="true">
        {format(value)}
      </span>
      <span className="sr-only">{format(value)}</span>
      {suffix}
    </span>
  )
}
