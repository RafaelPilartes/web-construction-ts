import { useRef, type ReactNode } from 'react'
import { useSearchParams } from 'react-router'
import { ContactForm } from '../components/contact/ContactForm'
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from '../components/icons'
import { AngolaMap } from '../components/ui/AngolaMap'
import { FaqList } from '../components/ui/FaqList'
import { Kicker } from '../components/ui/Kicker'
import { PageHero } from '../components/ui/PageHero'
import { COMPANY, FAQ } from '../content'
import { CONTACT_FORM_ID } from '../constants/routes.constant'
import { useLocale } from '../hooks/useLocale'
import { useLocalized } from '../hooks/useLocalized'
import { usePageMotion } from '../hooks/usePageMotion'
import { usePageTitle } from '../hooks/usePageTitle'

function Channel({ href, icon, label, value, external = false, accent = false }: { href: string; icon: ReactNode; label: string; value: string; external?: boolean; accent?: boolean }) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className={`press-feedback group flex items-center gap-4 rounded-2xl p-4 ${accent ? 'bg-[#2f6f4f] text-cal hover-fine:bg-[#28603f]' : 'bg-(--theme-panel) text-(--theme-ink) hover-fine:bg-areia'}`}
    >
      <span className={`grid size-12 shrink-0 place-items-center rounded-xl ${accent ? 'bg-cal/15' : 'bg-(--theme-bg)'}`}>{icon}</span>
      <span className="min-w-0">
        <span className={`block font-mono text-[0.68rem] uppercase tracking-[0.12em] ${accent ? 'text-cal/75' : 'text-(--theme-soft)'}`}>{label}</span>
        <span className="mt-0.5 block truncate text-[1.05rem] font-medium tabular-nums">{value}</span>
      </span>
    </a>
  )
}

export function ContactPage() {
  const { copy } = useLocale()
  const t = useLocalized()
  const text = copy.pages.contact
  const contacts = COMPANY.contacts
  const [params] = useSearchParams()
  const ref = useRef<HTMLElement>(null)
  usePageMotion(ref)
  usePageTitle(text.kicker)

  return (
    <main ref={ref} id="conteudo" className="theme-cal relative z-10">
      <PageHero crumbs={[{ label: text.kicker }]} title={text.title} intro={text.intro} />

      <section className="px-5 pb-20 md:px-10 md:pb-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
          {/* The form sits on a paper-coloured sheet with one corner cut, like a site instruction slip. */}
          <div id={CONTACT_FORM_ID} className="scroll-mt-24 cut-corner rounded-b-[2rem] rounded-tl-[2rem] bg-white/55 p-5 shadow-[0_30px_60px_-40px_rgba(31,30,27,0.45)] ring-1 ring-grafite/10 [--cut:2.5rem] md:p-10">
            <h2 className="font-display text-[1.8rem] leading-tight text-grafite md:text-[2.2rem]">{copy.pages.form.title}</h2>
            <p className="mb-8 mt-2 max-w-[34rem] text-grafite-soft">{copy.pages.form.intro}</p>
            <ContactForm initialService={params.get('tipo')} />
          </div>

          <aside className="grid content-start gap-3 lg:sticky lg:top-24 lg:self-start">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-(--theme-accent)">{text.channelsTitle}</h2>
            <Channel href={contacts.whatsapp.href} external accent icon={<WhatsAppIcon className="size-6" />} label={text.whatsapp} value={contacts.whatsapp.display} />
            <Channel href={contacts.phone.href} icon={<PhoneIcon />} label={text.phone} value={contacts.phone.display} />
            <Channel href={contacts.email.href} icon={<MailIcon />} label={text.email} value={contacts.email.display} />
            <div className="grid gap-4 rounded-2xl border border-(--theme-line) p-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div className="flex gap-3">
                <PinIcon className="mt-0.5 size-5 shrink-0 text-(--theme-accent)" />
                <div>
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-(--theme-soft)">{text.address}</p>
                  <address className="mt-1 not-italic leading-snug text-(--theme-ink)">
                    {t(contacts.address).map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>
              <div className="flex gap-3">
                <ClockIcon className="mt-0.5 size-5 shrink-0 text-(--theme-accent)" />
                <div>
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-(--theme-soft)">{text.hours}</p>
                  <ul className="mt-1 leading-snug text-(--theme-ink)">
                    {t(contacts.hours).map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="rounded-2xl bg-(--theme-panel) p-5">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-(--theme-soft)">{text.mapTitle}</p>
              <AngolaMap title={`${text.mapTitle}: Talatona, Luanda`} pin={{ lon: contacts.lon, lat: contacts.lat, label: 'Soleira · Talatona' }} className="mx-auto mt-2 max-w-[22rem]" />
              <p className="mt-1 font-mono text-[0.68rem] text-(--theme-soft)">{text.mapNote}</p>
            </div>
          </aside>
        </div>
      </section>

      <section className="theme-areia px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <Kicker>{text.faqTitle}</Kicker>
            <h2 data-split="lines" key={copy.pages.services.faqLead} className="mt-4 font-display text-[2rem] leading-[1.04] text-(--theme-ink) md:text-[2.8rem]">
              {copy.pages.services.faqLead}
            </h2>
          </div>
          <FaqList items={FAQ.filter((item) => item.topic === 'geral')} />
        </div>
      </section>
    </main>
  )
}
