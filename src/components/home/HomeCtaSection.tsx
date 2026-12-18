import { COMPANY } from '../../content'
import { RollLabel } from '../ui/RollLabel'
import { contactFormRoute } from '../../constants/routes.constant'
import { useLocale } from '../../hooks/useLocale'
import { ArrowIcon, PhoneIcon, WhatsAppIcon } from '../icons'
import { SectionHeading } from '../SectionHeading'
import { TransitionLink } from '../TransitionLink'

/** Last section of the home page, on laterite: the quote form lives on the contacts page, one tap away. */
export function HomeCtaSection() {
  const { copy } = useLocale()
  const text = copy.pages.home.cta
  return (
    <section id="quote" data-theme="laterite" aria-labelledby="quote-title" className="scroll-mt-20 px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.3fr_1fr] md:items-end">
        <SectionHeading id="quote-title" copy={text} />
        <div data-reveal className="grid gap-3">
          <TransitionLink to={contactFormRoute()} className="roll-host press-feedback cta-arrow flex min-h-16 items-center justify-between gap-3 rounded-2xl bg-(--theme-cta) px-6 text-[1.1rem] font-medium text-(--theme-cta-ink)">
            <RollLabel>{text.primary}</RollLabel>
            <ArrowIcon className="cta-arrow-icon size-5" />
          </TransitionLink>
          <a href={COMPANY.contacts.whatsapp.href} target="_blank" rel="noreferrer" className="press-feedback flex min-h-14 items-center gap-3 rounded-2xl border border-(--theme-line) px-6 font-medium text-(--theme-ink) hover-fine:bg-white/10">
            <WhatsAppIcon className="size-5" />
            {text.secondary}
          </a>
          <a href={COMPANY.contacts.phone.href} className="press-feedback flex min-h-14 items-center gap-3 rounded-2xl border border-(--theme-line) px-6 font-medium tabular-nums text-(--theme-ink) hover-fine:bg-white/10">
            <PhoneIcon className="size-5" />
            {COMPANY.contacts.phone.display}
          </a>
        </div>
      </div>
    </section>
  )
}
