import { useRef } from 'react'
import { RollLabel } from '../components/ui/RollLabel'
import { ArrowIcon, CheckIcon, MailIcon, PinIcon } from '../components/icons'
import { CornerTab } from '../components/ui/CornerTab'
import { Kicker } from '../components/ui/Kicker'
import { PageHero } from '../components/ui/PageHero'
import { Photo } from '../components/ui/Photo'
import { COMPANY, JOBS, PAGE_PHOTOS } from '../content'
import { useLocale } from '../hooks/useLocale'
import { useLocalized } from '../hooks/useLocalized'
import { usePageMotion } from '../hooks/usePageMotion'
import { usePageTitle } from '../hooks/usePageTitle'
import { revealDelay } from '../services/revealStyle'

export function CareersPage() {
  const { copy } = useLocale()
  const t = useLocalized()
  const text = copy.pages.careers
  const ref = useRef<HTMLElement>(null)
  usePageMotion(ref)
  usePageTitle(text.kicker)
  const mailto = (subject: string) => `${COMPANY.contacts.email.href}?subject=${encodeURIComponent(subject)}`

  return (
    <main ref={ref} id="conteudo" className="theme-cal relative z-10">
      <PageHero
        crumbs={[{ label: text.kicker }]}
        title={text.title}
        intro={text.intro}
        aside={
          <div className="relative overflow-hidden rounded-[2rem]">
            <Photo photo={PAGE_PHOTOS.careers} sizes="(min-width: 1024px) 42vw, 100vw" priority className="aspect-[5/4] w-full object-cover" />
            <CornerTab position="bottom-right" className="[--tab-r:1.4rem]">
              <div className="rounded-[1.2rem] bg-(--theme-panel) px-5 py-4">
                <p className="font-display text-[2.4rem] leading-none text-(--theme-ink)">{JOBS.length}</p>
                <p className="mt-1 text-sm text-(--theme-soft)">{text.openingsTitle.toLowerCase()}</p>
              </div>
            </CornerTab>
          </div>
        }
      />

      <section className="theme-areia px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <Kicker>{text.perksTitle}</Kicker>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:[&>li:nth-child(odd)]:translate-y-10">
            {text.perks.map((perk, index) => (
              <li key={perk.title} data-reveal style={revealDelay(index * 70)} className="cut-corner rounded-b-[1.5rem] rounded-tl-[1.5rem] bg-(--theme-panel) p-6 [--cut:1.75rem]">
                <span className="grid size-9 place-items-center rounded-full bg-(--theme-ink) text-(--theme-bg)">
                  <CheckIcon />
                </span>
                <h3 className="mt-8 font-display text-[1.3rem] leading-tight text-(--theme-ink)">{perk.title}</h3>
                <p className="mt-2 text-pretty leading-relaxed text-(--theme-soft)">{perk.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <Kicker>{text.openingsTitle}</Kicker>
          <ul className="mt-8 border-t border-(--theme-line)">
            {JOBS.map((job) => (
              <li key={job.slug} data-reveal className="border-b border-(--theme-line)">
                <details className="group">
                  <summary className="grid min-h-20 cursor-pointer list-none items-center gap-3 py-6 md:grid-cols-[1fr_12rem_14rem_auto] md:gap-8 [&::-webkit-details-marker]:hidden">
                    <span className="font-display text-[1.3rem] leading-tight text-(--theme-ink) md:text-[1.6rem]">{t(job.title)}</span>
                    <span className="flex items-center gap-2 text-sm text-(--theme-soft)">
                      <PinIcon className="size-4" />
                      {job.place}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.08em] text-(--theme-accent)">{t(job.type)}</span>
                    <span aria-hidden="true" className="hidden size-10 place-items-center rounded-full border border-(--theme-line) transition-transform duration-300 group-open:rotate-90 md:grid">
                      <ArrowIcon />
                    </span>
                  </summary>
                  <div className="grid gap-6 pb-8 md:grid-cols-[1fr_1fr_auto] md:items-end">
                    <p className="max-w-[32rem] text-pretty leading-relaxed text-(--theme-soft)">{t(job.summary)}</p>
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.12em] text-(--theme-ink)">{text.requirements}</p>
                      <ul className="mt-3 grid gap-1.5">
                        {t(job.requirements).map((requirement) => (
                          <li key={requirement} className="flex items-start gap-2 text-(--theme-soft)">
                            <CheckIcon className="mt-1 size-4 shrink-0 text-(--theme-accent)" />
                            {requirement}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <a href={mailto(text.applySubject(t(job.title)))} className="roll-host press-feedback cta-arrow inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-grafite px-6 font-medium text-cal md:self-end">
                      <RollLabel>{text.apply}</RollLabel>
                      <ArrowIcon className="cta-arrow-icon size-4" />
                    </a>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="theme-laterite px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 data-split="lines" key={text.spontaneousTitle} className="font-display text-[2rem] leading-[1.04] text-(--theme-ink) md:text-[3rem]">
              {text.spontaneousTitle}
            </h2>
            <p data-reveal className="mt-4 max-w-[34rem] text-(--theme-soft)">
              {text.spontaneousBody}
            </p>
          </div>
          <a href={mailto(text.spontaneousButton)} className="press-feedback inline-flex min-h-12 shrink-0 items-center gap-2 self-start rounded-full bg-(--theme-cta) px-6 font-medium text-(--theme-cta-ink)">
            <MailIcon className="size-5" />
            {text.spontaneousButton}
          </a>
        </div>
      </section>
    </main>
  )
}
