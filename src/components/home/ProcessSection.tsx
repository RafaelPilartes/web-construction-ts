import { useEffect, useRef, useState } from 'react'
import { HOUSE_COVER_SRC } from '../../constants/stills.constant'
import { useLocale } from '../../hooks/useLocale'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { SectionHeading } from '../SectionHeading'
import { ProcessIllustration } from './ProcessIllustration'

/**
 * The process as a line of works that advances with the scroll. A vertical setting-out line runs down the
 * section and fills as you read; a marker (the Soleira doorway) rides on its tip. Each stage lights up when the
 * marker reaches it, and its drawing draws itself. Wide screens alternate drawings left and right of the line;
 * phones keep the line on the left.
 *
 * The progress is read from the section's position on every scroll (not a ScrollTrigger), so the pinned works
 * strip below and the 3D pins above can never shift it. Reduced motion: line full, every stage lit and drawn.
 */
export function ProcessSection({ coverAlt }: { coverAlt: string }) {
  const { copy } = useLocale()
  const text = copy.pages.home.process
  const reducedMotion = usePrefersReducedMotion()
  const list = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(-1)

  useEffect(() => {
    const element = list.current
    if (!element) return
    if (reducedMotion) {
      element.style.setProperty('--progress', '1')
      return
    }
    let frame = 0
    const update = () => {
      frame = 0
      const rect = element.getBoundingClientRect()
      const anchor = window.innerHeight * 0.55
      const progress = Math.min(1, Math.max(0, (anchor - rect.top) / rect.height))
      element.style.setProperty('--progress', progress.toFixed(4))
      const steps = element.querySelectorAll<HTMLElement>('[data-step]')
      let current = -1
      steps.forEach((step, index) => {
        if (step.getBoundingClientRect().top < anchor) current = index
      })
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [reducedMotion])

  return (
    <section data-theme="areia" aria-labelledby="process-title" className="px-5 pb-12 pt-16 md:px-10 md:pb-16 md:pt-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <SectionHeading id="process-title" copy={text} />
          <div className="relative w-44 justify-self-start md:w-56 md:justify-self-end">
            <img
              data-flip-id="house-cover"
              data-flip-role="source"
              src={HOUSE_COVER_SRC}
              width={1600}
              height={1000}
              alt={coverAlt}
              loading="lazy"
              className="relative aspect-[4/3] w-full rounded-xl object-cover shadow-[0_14px_30px_-18px_rgba(31,30,27,0.55)]"
            />
          </div>
        </div>

        <ol ref={list} className="process-track relative mt-14 grid gap-14 md:mt-20 md:gap-20" style={{ '--progress': 0 } as React.CSSProperties}>
          {/* The setting-out line, its filled part, and the doorway marker riding the tip. */}
          <span aria-hidden="true" className="absolute bottom-0 left-[1.375rem] top-0 w-px bg-(--theme-line) md:left-1/2" />
          <span aria-hidden="true" className="process-fill absolute bottom-0 left-[1.375rem] top-0 w-[3px] -translate-x-px origin-top bg-laterite md:left-1/2" />
          <span aria-hidden="true" className="process-marker absolute left-[1.375rem] top-0 z-10 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-grafite text-cal shadow-[0_8px_20px_-8px_rgba(31,30,27,0.6)] md:left-1/2">
            <svg viewBox="0 0 48 48" className="size-6">
              <path fill="currentColor" d="M12 38V6h24v32h-6V12H18v26z" />
              <path fill="var(--color-luz)" d="M18 27l12-7v18H18z" />
              <rect x="6" y="40" width="36" height="4" fill="var(--color-laterite)" />
            </svg>
          </span>

          {text.steps.map((step, index) => {
            const lit = reducedMotion || index <= active
            const right = index % 2 === 1
            return (
              <li
                key={step.title}
                data-step
                data-lit={lit ? '' : undefined}
                className="process-stage relative grid gap-6 pl-16 md:grid-cols-2 md:gap-20 md:pl-0"
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-[1.375rem] top-1 z-[5] grid size-7 -translate-x-1/2 place-items-center rounded-full border-2 font-mono text-[0.7rem] tabular-nums transition-colors duration-300 md:left-1/2 ${
                    lit ? 'border-laterite bg-laterite text-cal' : 'border-(--theme-line) bg-(--theme-bg) text-(--theme-soft)'
                  }`}
                >
                  {index + 1}
                </span>
                <div className={`text-(--theme-ink) md:px-6 ${right ? 'md:order-2' : 'md:text-right'}`}>
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-(--theme-accent)">{step.tag}</p>
                  <h3 className="mt-2 font-display text-[1.6rem] leading-tight md:text-[2rem]">{step.title}</h3>
                  <p className={`mt-3 max-w-[26rem] text-pretty leading-relaxed text-(--theme-soft) ${right ? '' : 'md:ml-auto'}`}>{step.body}</p>
                </div>
                <div className={`max-w-[22rem] text-(--theme-ink) md:max-w-[20rem] ${right ? 'md:order-1 md:ml-auto' : ''}`}>
                  <div className="cut-corner rounded-b-[1.25rem] rounded-tl-[1.25rem] bg-(--theme-panel) p-4 [--cut:1.5rem]">
                    <ProcessIllustration step={index} />
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
