import { COMPANY, PARTNERS } from '../../content'
import { ROUTES } from '../../constants/routes.constant'
import { useLocale } from '../../hooks/useLocale'
import { useLocalized } from '../../hooks/useLocalized'
import { revealDelay } from '../../services/revealStyle'
import { ArrowIcon } from '../icons'
import { SectionHeading } from '../SectionHeading'
import { TransitionLink } from '../TransitionLink'
import { PartnerLogo } from '../ui/PartnerLogo'
import { StatCounter } from '../ui/StatCounter'

/** The company in numbers (each one counts up once), then a slow belt of partner logos. */
export function NumbersSection() {
  const { copy } = useLocale()
  const t = useLocalized()
  const text = copy.pages.home
  return (
    <section data-theme="grafite" aria-labelledby="numbers-title" className="overflow-hidden py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-10 xl:px-0">
        <SectionHeading id="numbers-title" copy={text.numbers} />
        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 md:mt-16 md:grid-cols-3">
          {COMPANY.stats.map((stat, index) => (
            <div key={stat.label.pt} data-reveal style={revealDelay(index * 60)} className={`border-t-2 border-(--theme-ink) pt-4 ${index % 3 === 1 ? 'md:translate-y-8' : ''}`}>
              <dd className="font-display text-[2.6rem] leading-none text-(--theme-ink) md:text-[4.2rem]">
                <StatCounter value={stat.value} suffix={stat.suffix} />
              </dd>
              <dt className="mt-2 text-(--theme-soft)">{t(stat.label)}</dt>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-24 md:mt-32">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-5 md:px-10 xl:px-0">
          <div>
            <p data-reveal className="font-mono text-xs uppercase tracking-[0.14em] text-(--theme-accent)">
              {text.partners.kicker}
            </p>
            <h3 data-reveal className="mt-3 max-w-[22ch] font-display text-[1.6rem] leading-tight text-(--theme-ink) md:text-[2rem]">
              {text.partners.title}
            </h3>
          </div>
          <TransitionLink to={ROUTES.partners} className="cta-arrow inline-flex items-center gap-2 font-medium text-(--theme-ink)">
            <span className="link-underline">
              <span>{text.partners.cta}</span>
            </span>
            <ArrowIcon className="cta-arrow-icon size-4" />
          </TransitionLink>
        </div>
        {/* Two copies of the row slide left forever; the second one is hidden from screen readers. */}
        <div className="logo-belt mt-10 flex w-max gap-4 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          {[0, 1].map((copyIndex) => (
            <ul key={copyIndex} aria-hidden={copyIndex === 1 ? true : undefined} className="logo-belt-row flex shrink-0 gap-4">
              {PARTNERS.map((partner) => (
                <li key={partner.id} className="grid h-24 w-56 place-items-center rounded-2xl bg-(--theme-panel) px-6">
                  <PartnerLogo id={partner.id} label={partner.name} className="h-auto max-h-14 w-full text-(--theme-ink)/85" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
