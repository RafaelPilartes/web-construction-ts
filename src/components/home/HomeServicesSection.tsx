import { PROJECTS, SERVICES } from '../../content'
import { ROUTES, serviceRoute } from '../../constants/routes.constant'
import { useLocale } from '../../hooks/useLocale'
import { useLocalized } from '../../hooks/useLocalized'
import { revealDelay } from '../../services/revealStyle'
import { ArrowIcon, ArrowUpRightIcon } from '../icons'
import { SectionHeading } from '../SectionHeading'
import { TransitionLink } from '../TransitionLink'
import { CornerTab } from '../ui/CornerTab'
import { Photo } from '../ui/Photo'
import { RollLabel } from '../ui/RollLabel'
import { ServiceIcon } from '../ui/ServiceIcon'

const pad = (value: number) => String(value).padStart(2, '0')

/**
 * The six services as cards with a chamfered corner and a big outlined number. Hovering a card raises a photo
 * of that kind of work from the bottom and turns the text to lime; on touch screens the photo is always there.
 * Cards rise and unmask in a stagger that follows the grid (column first, then row). The arrow sits in a tab cut
 * into the corner. Keeps id="services" for the skip link.
 */
export function HomeServicesSection() {
  const { copy } = useLocale()
  const t = useLocalized()
  const text = copy.pages.home.services
  return (
    <section id="services" data-theme="cal" aria-labelledby="services-title" className="scroll-mt-20 px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="services-title" copy={text} />
          <TransitionLink to={ROUTES.services} className="roll-host press-feedback cta-arrow inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full border border-(--theme-line) px-5 text-sm font-medium text-(--theme-ink) hover-fine:border-(--theme-ink)">
            <RollLabel>{text.all}</RollLabel>
            <ArrowIcon className="cta-arrow-icon size-4" />
          </TransitionLink>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const count = PROJECTS.filter((project) => project.category === service.slug).length
            return (
              <li key={service.slug} data-reveal className="service-card-wrap" style={revealDelay((index % 3) * 90 + Math.floor(index / 3) * 140)}>
                <TransitionLink to={serviceRoute(service.slug)} className="service-card group">
                  <span className="service-card__photo" aria-hidden="true">
                    <Photo photo={service.photo} sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw" className="size-full object-cover" />
                  </span>
                  <span className="service-card__body">
                    <span className="flex items-start justify-between">
                      <span className="service-card__number" aria-hidden="true">
                        {pad(index + 1)}
                      </span>
                      <ServiceIcon slug={service.slug} className="service-card__icon size-12" />
                    </span>
                    <span className="mt-auto block">
                      <span className="service-card__ink block font-display text-[1.45rem] leading-tight md:text-[1.6rem]">{t(service.title)}</span>
                      <span className="service-card__soft mt-2 block max-w-[24rem] text-pretty leading-relaxed">{t(service.short)}</span>
                      <span className="service-card__soft mt-5 block pr-16 font-mono text-[0.7rem] uppercase tracking-[0.12em]">{copy.pages.common.projectsCount(count)}</span>
                    </span>
                  </span>
                  <CornerTab position="bottom-right" className="[--tab-r:1.1rem]">
                    <span className="service-card__arrow grid size-12 place-items-center rounded-full">
                      <ArrowUpRightIcon className="size-5" />
                    </span>
                  </CornerTab>
                </TransitionLink>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
