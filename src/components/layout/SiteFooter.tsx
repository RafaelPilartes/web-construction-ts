import { COMPANY, SERVICES } from '../../content'
import { ROUTES, serviceRoute } from '../../constants/routes.constant'
import { useLocale } from '../../hooks/useLocale'
import { useLocalized } from '../../hooks/useLocalized'
import { scrollToId } from '../../services/smoothScrollService'
import { BrandLogo } from '../BrandLogo'
import { TransitionLink } from '../TransitionLink'

const COPYRIGHT_YEAR = new Date().getFullYear()

/** Site footer: company, pages, services, contacts, and the concept-project notice. */
export function SiteFooter() {
  const { copy } = useLocale()
  const t = useLocalized()
  const footer = copy.pages.footer
  const nav = copy.pages.nav
  const contacts = COMPANY.contacts
  const pages = [
    { href: ROUTES.about, label: nav.about },
    { href: ROUTES.projects, label: nav.projects },
    { href: ROUTES.partners, label: nav.partners },
    { href: ROUTES.careers, label: nav.careers },
    { href: ROUTES.contact, label: nav.contact },
  ]
  const heading = 'font-mono text-[0.7rem] uppercase tracking-[0.14em] text-cal/55'

  return (
    <footer className="relative z-10 overflow-hidden bg-grafite px-5 pb-8 pt-16 text-cal md:px-10 md:pt-24">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.2fr] lg:gap-10">
        <div className="max-w-sm">
          <BrandLogo />
          <p className="mt-5 text-pretty leading-relaxed text-cal/70">{footer.tagline}</p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-cal/15 px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-cal/60">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-laterite" />
            {footer.licence}
          </p>
        </div>
        <nav aria-label={footer.navTitle}>
          <h2 className={heading}>{footer.navTitle}</h2>
          <ul className="mt-4 grid gap-2">
            {pages.map((page) => (
              <li key={page.href}>
                <TransitionLink to={page.href} className="link-underline inline-flex min-h-8 items-center text-cal/85 hover-fine:text-cal">
                  <span>{page.label}</span>
                </TransitionLink>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={footer.servicesTitle}>
          <h2 className={heading}>{footer.servicesTitle}</h2>
          <ul className="mt-4 grid gap-2">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <TransitionLink to={serviceRoute(service.slug)} className="link-underline inline-flex min-h-8 items-center text-cal/85 hover-fine:text-cal">
                  <span>{t(service.title)}</span>
                </TransitionLink>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className={heading}>{footer.contactTitle}</h2>
          <address className="mt-4 grid gap-2 not-italic">
            <a href={contacts.phone.href} className="link-underline min-h-8 tabular-nums text-cal/85 hover-fine:text-cal">
              <span>{contacts.phone.display}</span>
            </a>
            <a href={contacts.whatsapp.href} target="_blank" rel="noreferrer" className="link-underline min-h-8 text-cal/85 hover-fine:text-cal">
              <span>WhatsApp · {contacts.whatsapp.display}</span>
            </a>
            <a href={contacts.email.href} className="link-underline min-h-8 text-cal/85 hover-fine:text-cal">
              <span>{contacts.email.display}</span>
            </a>
            <p className="mt-2 text-cal/70">{t(contacts.address).join(', ')}</p>
          </address>
          <h2 className={`${heading} mt-7`}>{footer.hoursTitle}</h2>
          <ul className="mt-3 grid gap-1 text-sm text-cal/70">
            {t(contacts.hours).map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-7xl flex-col gap-6 border-t border-cal/15 pt-6 md:flex-row md:items-start md:justify-between">
        <p className="max-w-2xl text-pretty text-sm leading-relaxed text-cal/60">{footer.disclaimer}</p>
        <div className="flex shrink-0 flex-wrap items-center gap-5 text-sm">
          <ul className="flex gap-4" aria-label={footer.followTitle}>
            {COMPANY.social.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="link-underline text-cal/70 hover-fine:text-cal">
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => scrollToId('top')} className="press-feedback whitespace-nowrap rounded-full border border-cal/20 px-3.5 py-2 text-cal/80 hover-fine:text-cal">
            {footer.backToTop} ↑
          </button>
        </div>
      </div>

      {/* The wordmark, cut by the bottom edge, standing on its threshold. */}
      <div aria-hidden="true" className="pointer-events-none mx-auto mt-14 max-w-7xl select-none">
        <p className="font-display text-[22vw] leading-[0.72] tracking-[-0.05em] text-cal/[0.06] [font-stretch:125%] xl:text-[17rem]">soleira</p>
        <div className="h-2 w-full bg-laterite/80" />
      </div>
      <p className="mx-auto mt-4 max-w-7xl font-mono text-[0.68rem] uppercase tracking-[0.12em] text-cal/45">
        © {COPYRIGHT_YEAR} {COMPANY.legalName}
      </p>
    </footer>
  )
}
