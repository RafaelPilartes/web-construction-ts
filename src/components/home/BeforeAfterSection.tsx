import { useRef, useState } from 'react'
import { PROJECTS, provinceById } from '../../content'
import { projectRoute } from '../../constants/routes.constant'
import { useLocale } from '../../hooks/useLocale'
import { useLocalized } from '../../hooks/useLocalized'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { gsap, useGSAP } from '../../services/gsapSetup'
import { ArrowIcon } from '../icons'
import { SectionHeading } from '../SectionHeading'
import { TransitionLink } from '../TransitionLink'
import { BeforeAfter } from '../ui/BeforeAfter'
import { RollLabel } from '../ui/RollLabel'

const PAIRS = PROJECTS.filter((project) => project.beforeAfter)

/**
 * Before and after of a work, on the home page, right after the band. One pair at a time under a big divider;
 * the words BEFORE and AFTER stand huge in each half and travel with it. Picking another work wipes the new
 * pair in from the side it was picked on, and its caption swaps in.
 */
export function BeforeAfterSection() {
  const { copy } = useLocale()
  const t = useLocalized()
  const text = copy.pages.home.beforeAfter
  const reducedMotion = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)
  const [switched, setSwitched] = useState(false)
  const direction = useRef(1)
  const stage = useRef<HTMLDivElement>(null)
  const project = PAIRS[index]
  const province = provinceById(project.province)

  useGSAP(
    () => {
      if (!switched || reducedMotion || !stage.current) return
      const from = direction.current === 1 ? 'inset(0% 0% 0% 100% round 2rem)' : 'inset(0% 100% 0% 0% round 2rem)'
      gsap.fromTo(stage.current, { clipPath: from }, { clipPath: 'inset(0% 0% 0% 0% round 2rem)', duration: 0.8, ease: 'expo.out', clearProps: 'clipPath' })
    },
    { dependencies: [index], scope: stage, revertOnUpdate: true },
  )

  const select = (next: number) => {
    if (next === index) return
    direction.current = next > index ? 1 : -1
    setSwitched(true)
    setIndex(next)
  }

  return (
    <section data-theme="cal" aria-labelledby="before-after-title" className="px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="before-after-title" copy={text} />
          <TransitionLink
            to={projectRoute(project.slug)}
            className="roll-host press-feedback cta-arrow inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-grafite px-5 text-sm font-medium text-cal"
          >
            <RollLabel>{text.cta}</RollLabel>
            <ArrowIcon className="cta-arrow-icon size-4" />
          </TransitionLink>
        </div>

        <div role="group" aria-label={text.pick} data-reveal className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0" data-lenis-prevent-horizontal>
          {PAIRS.map((item, itemIndex) => {
            const current = itemIndex === index
            return (
              <button
                key={item.slug}
                type="button"
                aria-pressed={current}
                onClick={() => select(itemIndex)}
                className={`press-feedback flex min-h-12 shrink-0 items-center gap-3 rounded-full border py-1.5 pl-1.5 pr-4 text-left text-sm transition-colors duration-200 ${
                  current ? 'border-grafite bg-grafite text-cal' : 'border-(--theme-line) text-(--theme-ink) hover-fine:border-grafite/40'
                }`}
              >
                <img src={`/photos/${item.cover.file}-sm.webp`} alt="" width={36} height={36} loading="lazy" className="size-9 rounded-full object-cover" />
                <span className="whitespace-nowrap">{t(item.title)}</span>
              </button>
            )
          })}
        </div>

        <div data-reveal className="mt-6">
          <div ref={stage} key={project.slug}>
            <BeforeAfter pair={project.beforeAfter!} label={`${copy.pages.project.sliderLabel}: ${t(project.title)}`} bigWords hint={!switched} />
          </div>
          <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <p key={`${project.slug}-caption`} className="swap-in font-display text-[1.25rem] leading-tight text-(--theme-ink) md:text-[1.5rem]" aria-live="polite">
              {t(project.title)}
              <span className="ml-3 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-(--theme-accent)">
                {project.place} · {province?.name} · {project.year}
              </span>
            </p>
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-(--theme-soft)">{text.hint}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
