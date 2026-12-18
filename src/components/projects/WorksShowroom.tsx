import { useRef, useState } from 'react'
import { PROJECTS, provinceById, serviceBySlug } from '../../content'
import { contactFormRoute, projectRoute } from '../../constants/routes.constant'
import { useLocale } from '../../hooks/useLocale'
import { useLocalized } from '../../hooks/useLocalized'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { gsap, useGSAP } from '../../services/gsapSetup'
import { ArrowIcon } from '../icons'
import { TransitionLink } from '../TransitionLink'
import { CornerTab } from '../ui/CornerTab'
import { Photo } from '../ui/Photo'
import { RollLabel } from '../ui/RollLabel'

const FEATURED = PROJECTS.filter((project) => project.featured)

/**
 * The featured works as a showroom: one work large in the middle, the whole section taking on its tone
 * (asphalt for a road, laterite for a school, lime for a house), its story on the left, its fact sheet on the
 * right and the other works as thumbnails underneath. Picking another work slides its photo in from the side
 * it was picked on; the texts swap in; the ground eases to the new tone and the header follows it.
 */
export function WorksShowroom() {
  const { copy } = useLocale()
  const t = useLocalized()
  const text = copy.pages.projects.showroom
  const reducedMotion = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)
  const direction = useRef(1)
  const stage = useRef<HTMLDivElement>(null)
  const project = FEATURED[index]
  const service = serviceBySlug(project.category)
  const province = provinceById(project.province)
  const light = project.tone.ink === 'light'

  useGSAP(
    () => {
      const current = stage.current?.querySelector('[data-current="true"]')
      if (!current || reducedMotion) return
      gsap.fromTo(
        current,
        { autoAlpha: 0, x: 60 * direction.current, scale: 0.94 },
        { autoAlpha: 1, x: 0, scale: 1, duration: 0.8, ease: 'expo.out', clearProps: 'opacity,visibility,transform' },
      )
    },
    { dependencies: [index], scope: stage, revertOnUpdate: true },
  )

  const select = (next: number) => {
    if (next === index) return
    direction.current = next > index ? 1 : -1
    setIndex(next)
  }

  const line = light ? 'border-cal/15' : 'border-grafite/15'
  return (
    <section
      aria-labelledby="showroom-title"
      data-header-tone={light ? 'dark' : 'light'}
      className={`showroom relative overflow-hidden ${light ? 'text-cal' : 'text-grafite'}`}
      style={{ '--showroom-bg': project.tone.bg } as React.CSSProperties}
    >
      <div className="showroom__glow" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-8 px-5 py-20 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.45fr)_minmax(0,0.7fr)] md:items-center md:px-10 md:py-28">
        <div className="order-2 md:order-1">
          <p className={`font-mono text-[0.7rem] uppercase tracking-[0.16em] ${light ? 'text-luz' : 'text-laterite-deep'}`}>
            {text.kicker} · <span className="tabular-nums">{text.count(index + 1, FEATURED.length)}</span>
          </p>
          <h2 id="showroom-title" className="sr-only">
            {text.title}
          </h2>
          <p key={project.slug} className="swap-in mt-3 text-balance font-display text-[2.3rem] leading-[0.96] md:text-[3.1rem]" aria-live="polite">
            {t(project.title)}
          </p>
          <p key={`${project.slug}-meta`} className="swap-in mt-3 font-mono text-[0.7rem] uppercase tracking-[0.12em] opacity-70">
            {service ? t(service.title) : ''} · {project.place} · {project.year}
          </p>
          <p key={`${project.slug}-summary`} className="swap-in mt-5 max-w-[34ch] text-pretty leading-relaxed opacity-80">
            {t(project.summary)}
          </p>
          <p key={`${project.slug}-headline`} className="swap-in mt-6 font-display text-[1.7rem] leading-none">
            {t(project.headline)}
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            <TransitionLink
              to={projectRoute(project.slug)}
              className={`roll-host press-feedback cta-arrow inline-flex min-h-12 items-center gap-2 rounded-full px-5 text-sm font-medium ${light ? 'bg-cal text-grafite' : 'bg-grafite text-cal'}`}
            >
              <RollLabel>{text.see}</RollLabel>
              <ArrowIcon className="cta-arrow-icon size-4" />
            </TransitionLink>
            <TransitionLink to={contactFormRoute(project.category)} className={`roll-host press-feedback inline-flex min-h-12 items-center rounded-full border px-5 text-sm ${light ? 'border-cal/30' : 'border-grafite/30'}`}>
              <RollLabel>{text.similar}</RollLabel>
            </TransitionLink>
          </div>
        </div>

        <div ref={stage} className="relative order-1 aspect-[4/3] overflow-hidden rounded-[2rem] md:order-2" aria-hidden="true">
          {FEATURED.map((item, itemIndex) => (
            <div key={item.slug} className="showroom__slot" data-current={itemIndex === index}>
              <Photo photo={item.cover} sizes="(min-width: 768px) 46vw, 100vw" priority={itemIndex === 0} className="size-full object-cover" />
            </div>
          ))}
          <CornerTab position="bottom-right" className="[--tab-bg:var(--showroom-bg)] [--tab-r:1.3rem]">
            <span key={project.slug} className="swap-in flex items-center gap-2 rounded-[1.1rem] px-4 py-3 font-mono text-[0.72rem] uppercase tracking-[0.12em]">
              <span aria-hidden="true" className="h-[3px] w-4 bg-laterite" />
              {province?.name}
            </span>
          </CornerTab>
        </div>

        <dl className={`order-3 hidden gap-4 border-l pl-5 text-sm md:grid ${line}`}>
          {project.specs.slice(0, 4).map((spec) => (
            <div key={`${project.slug}-${spec.label.pt}`} className="swap-in">
              <dt className="font-mono text-[0.62rem] uppercase tracking-[0.14em] opacity-60">{t(spec.label)}</dt>
              <dd className="mt-1">{t(spec.value)}</dd>
            </div>
          ))}
        </dl>

        <div role="group" aria-label={text.pick} className="order-4 -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:col-span-3 md:mx-0 md:flex-wrap md:justify-center md:overflow-visible md:px-0" data-lenis-prevent-horizontal>
          {FEATURED.map((item, itemIndex) => (
            <button
              key={item.slug}
              type="button"
              aria-pressed={itemIndex === index}
              onClick={() => select(itemIndex)}
              className={`showroom__thumb press-feedback flex flex-none items-center gap-3 rounded-2xl border py-2 pl-2 pr-4 text-left text-sm ${line}`}
            >
              <img src={`/photos/${item.cover.file}-sm.webp`} alt="" width={64} height={48} loading="lazy" className="h-12 w-16 rounded-xl object-cover" />
              <span>
                <span className="block max-w-[12rem] truncate font-medium">{t(item.title)}</span>
                <span className="block text-xs opacity-65">
                  {provinceById(item.province)?.name} · {item.year}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
