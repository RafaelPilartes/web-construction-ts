import { useRef } from 'react'
import { useParams } from 'react-router'
import { CheckIcon } from '../components/icons'
import { TransitionLink } from '../components/TransitionLink'
import { CornerTab } from '../components/ui/CornerTab'
import { CtaBand } from '../components/ui/CtaBand'
import { FaqList } from '../components/ui/FaqList'
import { Kicker } from '../components/ui/Kicker'
import { PageHero } from '../components/ui/PageHero'
import { Photo } from '../components/ui/Photo'
import { ProjectCard } from '../components/ui/ProjectCard'
import { ServiceIcon } from '../components/ui/ServiceIcon'
import { FAQ, PROJECTS, SERVICES, serviceBySlug } from '../content'
import { ROUTES, serviceRoute } from '../constants/routes.constant'
import { useLocale } from '../hooks/useLocale'
import { useLocalized } from '../hooks/useLocalized'
import { usePageMotion } from '../hooks/usePageMotion'
import { usePageTitle } from '../hooks/usePageTitle'
import { revealDelay } from '../services/revealStyle'
import type { Service } from '../types/content/service.interface'
import { NotFoundPage } from './NotFoundPage'

const pad = (value: number) => String(value).padStart(2, '0')

export function ServicePage() {
  const { slug = '' } = useParams()
  const service = serviceBySlug(slug)
  if (!service) return <NotFoundPage />
  // Keyed so moving between services remounts the page and its motion.
  return <ServiceView key={service.slug} service={service} />
}

function ServiceView({ service }: { service: Service }) {
  const { copy } = useLocale()
  const t = useLocalized()
  const text = copy.pages.services
  const ref = useRef<HTMLElement>(null)
  usePageMotion(ref)
  usePageTitle(t(service.title))

  const related = PROJECTS.filter((project) => project.category === service.slug)
  const topicFaq = FAQ.filter((item) => item.topic === service.slug)
  const faq = topicFaq.length >= 3 ? topicFaq : [...topicFaq, ...FAQ.filter((item) => item.topic === 'geral').slice(0, 3 - topicFaq.length)]
  const others = SERVICES.filter((other) => other.slug !== service.slug)
  const [headlineFact, ...otherFacts] = service.facts

  return (
    <main ref={ref} id="conteudo" className="theme-cal relative z-10">
      <PageHero
        crumbs={[{ label: text.kicker, href: ROUTES.services }, { label: t(service.title) }]}
        title={t(service.title)}
        intro={t(service.intro)}
        aside={
          <div className="relative overflow-hidden rounded-[2rem]">
            <Photo photo={service.photo} sizes="(min-width: 1024px) 42vw, 100vw" priority className="aspect-[4/3] w-full object-cover" />
            <CornerTab position="top-left">
              <span className="grid size-16 place-items-center rounded-[1.1rem] bg-(--theme-panel) text-(--theme-ink)">
                <ServiceIcon slug={service.slug} className="size-11" />
              </span>
            </CornerTab>
            {headlineFact && (
              <CornerTab position="bottom-right" className="[--tab-r:1.4rem]">
                <div className="rounded-[1.2rem] bg-grafite px-5 py-4 text-cal">
                  <p className="font-display text-[2rem] leading-none">{headlineFact.value}</p>
                  <p className="mt-1 max-w-[12rem] text-sm text-cal/75">{t(headlineFact.label)}</p>
                </div>
              </CornerTab>
            )}
          </div>
        }
      />

      {/* What it includes: the heading holds still on the left while the list scrolls past. */}
      <section className="px-5 pb-20 md:px-10 md:pb-28">
        <div className="mx-auto grid max-w-7xl gap-10 border-t border-(--theme-line) pt-12 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20 md:pt-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Kicker>{text.includesTitle}</Kicker>
            {otherFacts.length > 0 && (
              <dl className="mt-8 grid gap-6">
                {otherFacts.map((fact) => (
                  <div key={fact.value} data-reveal>
                    <dt className="sr-only">{t(fact.label)}</dt>
                    <dd className="font-display text-[2.4rem] leading-none text-(--theme-ink)">{fact.value}</dd>
                    <dd className="mt-1 text-sm text-(--theme-soft)">{t(fact.label)}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {t(service.includes).map((item, index) => (
              <li
                key={item}
                data-reveal
                style={revealDelay(index * 50)}
                className="cut-corner flex flex-row items-center gap-4 sm:min-h-28 sm:flex-col sm:items-start sm:justify-between sm:gap-6 rounded-bl-2xl rounded-br-2xl rounded-tl-2xl bg-(--theme-panel) p-5 [--cut:1.4rem]"
              >
                <span className="font-mono text-[0.7rem] tabular-nums text-(--theme-accent)">{pad(index + 1)}</span>
                <span className="flex items-start gap-2.5 text-[1.05rem] leading-snug text-(--theme-ink)">
                  <CheckIcon className="mt-1 size-4 shrink-0 text-(--theme-accent)" />
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How we do it: steps laid on a level line, like setting-out marks. */}
      <section className="theme-grafite px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <Kicker>{text.processTitle}</Kicker>
          <ol data-reveal="group" className="relative mt-12 grid gap-10 md:mt-16" style={{ gridTemplateColumns: `repeat(${service.process.length}, minmax(0, 1fr))` }}>
            <span aria-hidden="true" className="process-line absolute left-0 right-0 top-[1.375rem] hidden h-px bg-(--theme-line) md:block" />
            {service.process.map((step, index) => (
              <li key={step.title.pt} className="process-step relative max-md:col-span-full max-md:grid max-md:grid-cols-[2.75rem_1fr] max-md:gap-4" style={revealDelay(140 + index * 70)}>
                <span className="relative z-10 grid size-11 place-items-center rounded-full border border-(--theme-accent) bg-(--theme-bg) font-mono text-sm tabular-nums text-(--theme-accent)">
                  {index + 1}
                </span>
                <div className="md:mt-7 md:pr-6">
                  <h3 className="font-display text-[1.3rem] leading-tight text-(--theme-ink)">{t(step.title)}</h3>
                  <p className="mt-2 text-pretty leading-relaxed text-(--theme-soft)">{t(step.body)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Kicker>{copy.pages.common.projectsCount(related.length)}</Kicker>
              <h2 data-split="lines" key={text.relatedTitle} className="mt-4 font-display text-[2rem] leading-[1.04] text-(--theme-ink) md:text-[2.8rem]">
                {text.relatedTitle}
              </h2>
            </div>
            <TransitionLink to={`${ROUTES.projects}?tipo=${service.slug}`} className="link-underline font-medium text-(--theme-ink)">
              <span>{copy.pages.common.viewAll} →</span>
            </TransitionLink>
          </div>
          {related.length === 0 ? (
            <p className="mt-10 text-(--theme-soft)">{text.noRelated}</p>
          ) : (
            <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {related.slice(0, 3).map((project, index) => (
                <li key={project.slug} data-reveal style={revealDelay(index * 80)}>
                  <ProjectCard project={project} sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw" />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="theme-areia px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <Kicker>{text.faqTitle}</Kicker>
            <h2 data-split="lines" key={`${service.slug}-faq`} className="mt-4 font-display text-[2rem] leading-[1.04] text-(--theme-ink) md:text-[2.6rem]">
              {t(service.title)}
            </h2>
          </div>
          <FaqList items={faq} />
        </div>
      </section>

      <section aria-labelledby="other-services" className="px-5 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-7xl">
          <h2 id="other-services" className="font-mono text-xs uppercase tracking-[0.14em] text-(--theme-accent)">
            {text.otherTitle}
          </h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {others.map((other) => (
              <li key={other.slug}>
                <TransitionLink
                  to={serviceRoute(other.slug)}
                  className="press-feedback inline-flex min-h-12 items-center gap-3 rounded-full border border-(--theme-line) py-1.5 pl-1.5 pr-5 text-(--theme-ink) hover-fine:bg-(--theme-panel)"
                >
                  <span className="grid size-9 place-items-center rounded-full bg-(--theme-panel)">
                    <ServiceIcon slug={other.slug} className="size-6" />
                  </span>
                  {t(other.title)}
                </TransitionLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={text.ctaTitle} body={text.ctaBody} button={text.ctaButton} service={service.slug} />
    </main>
  )
}
