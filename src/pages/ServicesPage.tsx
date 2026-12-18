import { useRef } from 'react'
import { photo } from '../content/helpers'
import { ArrowIcon, CheckIcon } from '../components/icons'
import { TransitionLink } from '../components/TransitionLink'
import { CornerTab } from '../components/ui/CornerTab'
import { CtaBand } from '../components/ui/CtaBand'
import { FaqList } from '../components/ui/FaqList'
import { Kicker } from '../components/ui/Kicker'
import { PageHero } from '../components/ui/PageHero'
import { Photo } from '../components/ui/Photo'
import { ServiceIcon } from '../components/ui/ServiceIcon'
import { COMPANY, FAQ, PROJECTS, SERVICES } from '../content'
import { serviceRoute } from '../constants/routes.constant'
import { useLocale } from '../hooks/useLocale'
import { useLocalized } from '../hooks/useLocalized'
import { usePageMotion } from '../hooks/usePageMotion'
import { usePageTitle } from '../hooks/usePageTitle'
import { revealDelay } from '../services/revealStyle'

const pad = (value: number) => String(value).padStart(2, '0')
const HERO_PHOTO = photo('site-team', 'Equipa de capacete e colete à entrada de um edifício em obra.', 'Crew in helmets and vests at the entrance of a building under construction.')

export function ServicesPage() {
  const { copy } = useLocale()
  const t = useLocalized()
  const text = copy.pages.services
  const ref = useRef<HTMLElement>(null)
  usePageMotion(ref)
  usePageTitle(text.kicker)
  const delivered = COMPANY.stats[1]

  return (
    <main ref={ref} id="conteudo" className="theme-cal relative z-10">
      <PageHero
        crumbs={[{ label: text.kicker }]}
        title={text.title}
        intro={text.intro}
        aside={
          <div className="relative overflow-hidden rounded-[2rem]">
            <Photo photo={HERO_PHOTO} sizes="(min-width: 1024px) 40vw, 100vw" priority className="aspect-[5/4] w-full object-cover" />
            <CornerTab position="bottom-right" className="[--tab-r:1.4rem]">
              <div className="flex items-center gap-4 rounded-[1.2rem] bg-(--theme-panel) px-5 py-4">
                <p className="font-display text-[2.4rem] leading-none text-(--theme-ink)">{delivered.value}</p>
                <p className="max-w-[8rem] text-sm leading-snug text-(--theme-soft)">{t(delivered.label)}</p>
              </div>
            </CornerTab>
          </div>
        }
      />

      {/* Two columns that do not line up: the right one starts lower, like courses of brick in stretcher bond. */}
      <section aria-label={text.kicker} className="px-5 pb-20 md:px-10 md:pb-40">
        <ul className="mx-auto grid max-w-7xl gap-x-10 gap-y-16 md:grid-cols-2 md:gap-y-24">
          {SERVICES.map((service, index) => {
            const count = PROJECTS.filter((project) => project.category === service.slug).length
            return (
              <li key={service.slug} data-reveal style={revealDelay((index % 2) * 90)} className={index % 2 === 1 ? 'md:translate-y-32' : ''}>
                <TransitionLink to={serviceRoute(service.slug)} className="group block">
                  <div data-tilt className="tilt-card">
                    <div className="tilt-card-surface relative overflow-hidden rounded-[1.75rem]">
                      <Photo
                        photo={service.photo}
                        sizes="(min-width: 768px) 45vw, 100vw"
                        className="aspect-[3/2] w-full object-cover transition-transform duration-700 ease-[var(--ease-out-quint)] hover-fine:group-hover:scale-[1.04]"
                      />
                      <span aria-hidden="true" className="tilt-card-glare" />
                      <CornerTab position="top-left">
                        <div className="flex items-center gap-3 rounded-[1rem] bg-(--theme-panel) py-2 pl-2 pr-4">
                          <span className="grid size-12 place-items-center rounded-[0.8rem] bg-(--theme-bg) text-(--theme-ink)">
                            <ServiceIcon slug={service.slug} className="size-9" />
                          </span>
                          <span className="font-mono text-xs tabular-nums text-(--theme-accent)">{pad(index + 1)}</span>
                        </div>
                      </CornerTab>
                    </div>
                  </div>
                  <div className="mt-6 flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
                    <div>
                      <h2 className="font-display text-[1.7rem] leading-tight text-(--theme-ink) md:text-[2rem]">{t(service.title)}</h2>
                      <p className="mt-2 max-w-[32rem] text-pretty leading-relaxed text-(--theme-soft)">{t(service.short)}</p>
                    </div>
                    <span className="inline-flex items-center rounded-full border border-(--theme-line) px-3 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-(--theme-soft)">
                      {copy.pages.common.projectsCount(count)}
                    </span>
                  </div>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {t(service.includes)
                      .slice(0, 4)
                      .map((item) => (
                        <li key={item} className="flex items-start gap-2 text-[0.95rem] text-(--theme-soft)">
                          <CheckIcon className="mt-1 size-4 shrink-0 text-(--theme-accent)" />
                          {item}
                        </li>
                      ))}
                  </ul>
                  <p className="cta-arrow mt-6 inline-flex items-center gap-2 font-medium text-(--theme-ink)">
                    <span className="link-underline">
                      <span>{copy.pages.common.seeService}</span>
                    </span>
                    <ArrowIcon className="cta-arrow-icon size-4" />
                  </p>
                </TransitionLink>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="theme-areia px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <Kicker>{text.faqTitle}</Kicker>
            <h2 data-split="lines" key={text.faqLead} className="mt-4 font-display text-[2rem] leading-[1.04] text-(--theme-ink) md:text-[2.8rem]">
              {text.faqLead}
            </h2>
          </div>
          <FaqList items={FAQ.filter((item) => item.topic === 'geral')} />
        </div>
      </section>

      <CtaBand title={copy.pages.home.cta.title} body={copy.pages.home.cta.intro ?? text.ctaBody} button={text.ctaButton} />
    </main>
  )
}
