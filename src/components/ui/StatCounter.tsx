import { useRef } from 'react'
import { useLocale } from '../../hooks/useLocale'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { gsap, useGSAP } from '../../services/gsapSetup'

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

  useGSAP(
    () => {
      const element = ref.current
      if (!element || reducedMotion) return
      const counter = { value: 0 }
      element.textContent = format(0)
      gsap.to(counter, {
        value,
        duration: 1.6,
        ease: 'power2.out',
        scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        onUpdate: () => {
          element.textContent = format(counter.value)
        },
      })
    },
    { dependencies: [value, locale, reducedMotion], revertOnUpdate: true },
  )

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
