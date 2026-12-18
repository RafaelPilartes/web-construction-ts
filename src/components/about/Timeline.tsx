import { useRef, useState } from 'react'
import { COMPANY } from '../../content'
import { useLocale } from '../../hooks/useLocale'
import { useLocalized } from '../../hooks/useLocalized'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { gsap, ScrollTrigger, useGSAP } from '../../services/gsapSetup'
import { Kicker } from '../ui/Kicker'

/**
 * History, on graphite. On wide screens the year of the milestone being read stands huge on the left and
 * rolls to the next one as you scroll; a line on the right fills as the story goes on. Phones get the line and
 * the years inline. Reduced motion: everything static, the line full.
 */
export function Timeline() {
  const { copy } = useLocale()
  const t = useLocalized()
  const text = copy.pages.about.timeline
  const reducedMotion = usePrefersReducedMotion()
  const milestones = COMPANY.timeline
  const [active, setActive] = useState(0)
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (reducedMotion || !root.current) return
      gsap.fromTo('[data-timeline-fill]', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '[data-timeline-list]', start: 'top 60%', end: 'bottom 60%', scrub: true } })
      gsap.utils.toArray<HTMLElement>('[data-milestone]').forEach((item, index) => {
        ScrollTrigger.create({
          trigger: item,
          start: 'top 60%',
          end: 'bottom 60%',
          onToggle: (self) => {
            if (self.isActive) setActive(index)
          },
        })
      })
    },
    { scope: root, dependencies: [reducedMotion] },
  )

  // The big year rolls up digit by digit when it changes.
  const yearRef = useRef<HTMLParagraphElement>(null)
  useGSAP(
    () => {
      if (reducedMotion || !yearRef.current) return
      gsap.fromTo(yearRef.current.querySelectorAll('[data-digit]'), { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.5, ease: 'expo.out', stagger: 0.04 })
    },
    { dependencies: [active, reducedMotion] },
  )

  const year = String(milestones[active]?.year ?? COMPANY.foundedYear)
  return (
    <section ref={root} className="theme-grafite px-5 py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-24 lg:h-[calc(100svh-8rem)] lg:self-start">
            <Kicker>{text.kicker}</Kicker>
            <h2 data-split="lines" key={text.title} className="mt-4 max-w-[18ch] font-display text-[2rem] leading-[1.04] text-(--theme-ink) md:text-[2.8rem]">
              {text.title}
            </h2>
            <div className="mt-10 hidden lg:block" aria-hidden="true">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-(--theme-soft)">
                {active === 0 ? `${text.founded} ${COMPANY.foundedIn}` : t(milestones[active].title)}
              </p>
              <p ref={yearRef} key={year} className="mt-2 flex overflow-hidden font-display text-[11rem] leading-[0.85] tracking-[-0.05em] text-(--theme-accent)">
                {year.split('').map((digit, index) => (
                  <span key={`${digit}-${index}`} data-digit className="inline-block">
                    {digit}
                  </span>
                ))}
              </p>
              <div className="mt-6 h-2 w-40 bg-laterite" />
            </div>
          </div>

          <ol data-timeline-list className="relative grid gap-12 pl-10 md:gap-16 md:pl-14">
            <span aria-hidden="true" className="absolute bottom-2 left-[0.6875rem] top-2 w-px bg-(--theme-line) md:left-[1.1875rem]" />
            <span aria-hidden="true" data-timeline-fill className="absolute bottom-2 left-[0.6875rem] top-2 w-px origin-top bg-(--theme-accent) md:left-[1.1875rem]" />
            {milestones.map((milestone, index) => (
              <li key={milestone.year} data-milestone className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-10 top-1 grid size-[1.375rem] place-items-center rounded-full border transition-colors duration-300 md:-left-14 md:size-[2.375rem] ${
                    index <= active || reducedMotion ? 'border-(--theme-accent) bg-(--theme-accent)' : 'border-(--theme-line) bg-(--theme-bg)'
                  }`}
                >
                  <span className={`size-1.5 rounded-full md:size-2 ${index <= active || reducedMotion ? 'bg-(--theme-bg)' : 'bg-(--theme-line)'}`} />
                </span>
                <p className="font-display text-[2.4rem] leading-none text-(--theme-ink) md:text-[3rem]">{milestone.year}</p>
                <h3 className="mt-3 font-display text-[1.25rem] leading-tight text-(--theme-ink)">{t(milestone.title)}</h3>
                <p className="mt-2 max-w-[34rem] text-pretty leading-relaxed text-(--theme-soft)">{t(milestone.body)}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
