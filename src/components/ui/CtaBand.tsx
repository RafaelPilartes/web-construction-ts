import { COMPANY } from '../../content'
import { RollLabel } from './RollLabel'
import { contactFormRoute } from '../../constants/routes.constant'
import { useLocale } from '../../hooks/useLocale'
import type { ServiceSlug } from '../../types/content/service.interface'
import { ArrowIcon, WhatsAppIcon } from '../icons'
import { TransitionLink } from '../TransitionLink'

interface CtaBandProps {
  title: string
  body: string
  button: string
  service?: ServiceSlug
}

/** Closing call to action on laterite, with the quote form and WhatsApp side by side. */
export function CtaBand({ title, body, button, service }: CtaBandProps) {
  const { copy } = useLocale()
  return (
    <section className="theme-laterite px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
        <div>
          <h2 key={title} data-split="lines" className="max-w-[18ch] text-balance font-display text-[2.2rem] leading-[1.02] text-(--theme-ink) md:text-[3.4rem]">
            {title}
          </h2>
          <p data-reveal className="mt-5 max-w-[36rem] text-pretty leading-relaxed text-(--theme-soft) md:text-[1.08rem]">
            {body}
          </p>
        </div>
        <div data-reveal className="flex flex-wrap gap-3 md:justify-end">
          <TransitionLink
            to={contactFormRoute(service)}
            className="roll-host press-feedback cta-arrow inline-flex min-h-12 items-center gap-2 rounded-full bg-(--theme-cta) px-6 font-medium text-(--theme-cta-ink)"
          >
            <RollLabel>{button}</RollLabel>
            <ArrowIcon className="cta-arrow-icon size-4" />
          </TransitionLink>
          <a
            href={COMPANY.contacts.whatsapp.href}
            target="_blank"
            rel="noreferrer"
            className="press-feedback inline-flex min-h-12 items-center gap-2 rounded-full border border-(--theme-line) px-5 font-medium text-(--theme-ink) hover-fine:bg-white/10"
          >
            <WhatsAppIcon className="size-5" />
            {copy.pages.common.whatsapp}
          </a>
        </div>
      </div>
    </section>
  )
}
