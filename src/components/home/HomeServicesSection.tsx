import { PROJECTS, SERVICES } from '../../content'
import { ROUTES, serviceRoute } from '../../constants/routes.constant'
import { useLocale } from '../../hooks/useLocale'
import { useLocalized } from '../../hooks/useLocalized'
import { revealDelay } from '../../services/revealStyle'
import { ArrowIcon, ArrowUpRightIcon } from '../icons'
import { SectionHeading } from '../SectionHeading'
import { TransitionLink } from '../TransitionLink'
import { ServiceIcon } from '../ui/ServiceIcon'

const pad = (value: number) => String(value).padStart(2, '0')
const STAGGER_MS = [0, 50, 90, 120, 145, 165]

/** Six services as a ruled grid, each cell a link to its page. Keeps id="services" for the skip link. */
export function HomeServicesSection() {
  const { copy } = useLocale()
  const t = useLocalized()
  const text = copy.pages.home.services
  return (
    <section id="services" data-theme="cal" aria-labelledby="services-title" className="scroll-mt-20 px-5 py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="services-title" copy={text} layout="split" />
        <ul className="mt-12 grid border-t border-(--theme-line) md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const count = PROJECTS.filter((project) => project.category === service.slug).length
            return (
              <li key={service.slug} data-reveal style={revealDelay(STAGGER_MS[index] ?? 0)} className="border-b border-(--theme-line) md:[&:nth-child(even)]:border-l lg:border-l lg:[&:nth-child(3n+1)]:border-l-0">
                <TransitionLink to={serviceRoute(service.slug)} className="group flex h-full flex-col gap-6 py-8 transition-colors duration-200 md:px-8 hover-fine:bg-(--theme-panel)">
                  <div className="flex items-start justify-between">
                    <span className="text-(--theme-ink) transition-transform duration-300 ease-[var(--ease-out-quint)] hover-fine:group-hover:-translate-y-1">
                      <ServiceIcon slug={service.slug} className="size-14" />
                    </span>
                    <span className="font-mono text-xs tabular-nums text-(--theme-accent)">{pad(index + 1)}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-[1.35rem] leading-tight text-(--theme-ink) md:text-[1.5rem]">{t(service.title)}</h3>
                    <p className="mt-2 max-w-[26rem] text-pretty leading-relaxed text-(--theme-soft)">{t(service.short)}</p>
                  </div>
                  <div className="flex items-center justify-between font-mono text-[0.7rem] uppercase tracking-[0.1em] text-(--theme-soft)">
                    {copy.pages.common.projectsCount(count)}
                    <span className="grid size-9 place-items-center rounded-full border border-(--theme-line) text-(--theme-ink) transition-[transform,background-color,color] duration-200 hover-fine:group-hover:-rotate-12 hover-fine:group-hover:bg-(--theme-ink) hover-fine:group-hover:text-(--theme-bg)">
                      <ArrowUpRightIcon />
                    </span>
                  </div>
                </TransitionLink>
              </li>
            )
          })}
        </ul>
        <TransitionLink to={ROUTES.services} className="cta-arrow mt-10 inline-flex items-center gap-2 font-medium text-(--theme-ink)">
          <span className="link-underline">
            <span>{text.all}</span>
          </span>
          <ArrowIcon className="cta-arrow-icon size-4" />
        </TransitionLink>
      </div>
    </section>
  )
}
