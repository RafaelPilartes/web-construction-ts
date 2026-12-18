import { useRef } from 'react'
import { Timeline } from '../components/about/Timeline'
import { ArrowIcon, CheckIcon } from '../components/icons'
import { TransitionLink } from '../components/TransitionLink'
import { CornerTab } from '../components/ui/CornerTab'
import { CtaBand } from '../components/ui/CtaBand'
import { Kicker } from '../components/ui/Kicker'
import { PageHero } from '../components/ui/PageHero'
import { Photo } from '../components/ui/Photo'
import { StatCounter } from '../components/ui/StatCounter'
import { COMPANY, PAGE_PHOTOS, PRESS, TEAM } from '../content'
import { ROUTES } from '../constants/routes.constant'
import { useLocale } from '../hooks/useLocale'
import { useLocalized } from '../hooks/useLocalized'
import { usePageMotion } from '../hooks/usePageMotion'
import { usePageTitle } from '../hooks/usePageTitle'
import { revealDelay } from '../services/revealStyle'

const pad = (value: number) => String(value).padStart(2, '0')
const initials = (name: string) =>
  name
    .split(' ')
    .filter((part) => part.length > 2)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')

export function AboutPage() {
  const { copy, locale } = useLocale()
  const t = useLocalized()
  const text = copy.pages.about
  const founder = COMPANY.founder
  const safety = COMPANY.safety
  const ref = useRef<HTMLElement>(null)
  usePageMotion(ref)
  usePageTitle(text.kicker)
  const monthYear = (value: string) => {
    const [year, month] = value.split('-').map(Number)
    return new Intl.DateTimeFormat(locale === 'pt' ? 'pt-PT' : 'en-GB', { month: 'long', year: 'numeric' }).format(new Date(year, month - 1))
  }

  return (
    <main ref={ref} id="conteudo" className="theme-cal relative z-10">
      <PageHero
        crumbs={[{ label: text.kicker }]}
        title={text.title}
        intro={text.intro}
        aside={
          <div className="relative overflow-hidden rounded-[2rem]">
            <Photo photo={PAGE_PHOTOS.about} sizes="(min-width: 1024px) 42vw, 100vw" priority className="aspect-[5/4] w-full object-cover" />
            <CornerTab position="bottom-right" className="[--tab-r:1.4rem]">
              <div className="rounded-[1.2rem] bg-laterite px-5 py-4 text-cal">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-cal/80">
                  {text.timeline.founded} {COMPANY.foundedIn}
                </p>
                <p className="font-display text-[2.6rem] leading-none">{COMPANY.foundedYear}</p>
              </div>
            </CornerTab>
          </div>
        }
      />

      <Timeline />

      {/* Founder: the portrait is the largest image on the page, and the quote answers it. */}
      <section aria-labelledby="founder-title" className="px-5 py-20 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <figure data-reveal className="relative overflow-hidden rounded-[2rem] lg:sticky lg:top-24 lg:self-start">
            <Photo photo={founder.photo} portrait sizes="(min-width: 1024px) 44vw, 100vw" className="aspect-[4/5] w-full object-cover" />
            <CornerTab position="bottom-left" className="[--tab-r:1.4rem]">
              <figcaption className="rounded-[1.2rem] bg-(--theme-panel) px-5 py-4">
                <p className="font-display text-[1.2rem] leading-tight text-(--theme-ink)">{founder.name}</p>
                <p className="mt-1 max-w-[16rem] text-sm text-(--theme-soft)">{t(founder.role)}</p>
              </figcaption>
            </CornerTab>
          </figure>
          <div className="lg:pt-10">
            <Kicker>{text.founder.kicker}</Kicker>
            <h2 id="founder-title" className="sr-only">
              {text.founder.title}
            </h2>
            <blockquote className="relative mt-8">
              <span aria-hidden="true" className="absolute -left-2 -top-10 font-display text-[7rem] leading-none text-laterite/80 md:-left-6 md:-top-14 md:text-[9rem]">
                “
              </span>
              <p key={t(founder.quote)} data-split="lines" className="relative text-balance font-display text-[1.9rem] leading-[1.12] text-(--theme-ink) md:text-[2.7rem]">
                {t(founder.quote)}
              </p>
            </blockquote>
            <div className="mt-10 grid max-w-[38rem] gap-5 border-l-2 border-laterite pl-6">
              {t(founder.message).map((paragraph, index) => (
                <p key={paragraph.slice(0, 24)} data-reveal style={revealDelay(index * 80)} className="text-pretty text-[1.05rem] leading-relaxed text-(--theme-soft)">
                  {paragraph}
                </p>
              ))}
            </div>
            <p data-reveal className="mt-8 flex items-center gap-4">
              <span className="h-px w-12 bg-(--theme-ink)" />
              <span className="font-display text-[1.1rem] text-(--theme-ink)">{founder.name}</span>
            </p>
          </div>
        </div>
      </section>

      <section className="theme-areia px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <Kicker>{text.values.kicker}</Kicker>
          <h2 data-split="lines" key={text.values.title} className="mt-4 font-display text-[2rem] leading-[1.04] text-(--theme-ink) md:text-[2.8rem]">
            {text.values.title}
          </h2>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4 lg:[&>li:nth-child(even)]:translate-y-12">
            {COMPANY.values.map((value, index) => (
              <li key={value.title.pt} data-reveal style={revealDelay(index * 70)} className="cut-corner flex min-h-64 flex-col justify-between rounded-b-[1.5rem] rounded-tl-[1.5rem] bg-(--theme-panel) p-6 [--cut:1.75rem]">
                <span className="font-mono text-xs tabular-nums text-(--theme-accent)">{pad(index + 1)}</span>
                <div>
                  <h3 className="font-display text-[1.35rem] leading-tight text-(--theme-ink)">{t(value.title)}</h3>
                  <p className="mt-3 text-pretty leading-relaxed text-(--theme-soft)">{t(value.body)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 py-20 pt-28 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Kicker>{text.team.kicker}</Kicker>
              <h2 data-split="lines" key={text.team.title} className="mt-4 font-display text-[2rem] leading-[1.04] text-(--theme-ink) md:text-[2.8rem]">
                {text.team.title}
              </h2>
            </div>
            <p className="font-mono text-xs text-(--theme-soft)">{text.team.note}</p>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
            {TEAM.map((member, index) => (
              <li key={member.name} data-reveal style={revealDelay((index % 4) * 60)}>
                {/* A doorway frame in place of a portrait: the initials stand in the opening, on the threshold. */}
                <div className="relative flex aspect-[4/5] items-end justify-center overflow-hidden rounded-t-[999px] bg-(--theme-panel) pb-[18%]" aria-hidden="true">
                  <span className="font-display text-[3.4rem] leading-none text-(--theme-ink)/80 md:text-[4.2rem]">{initials(member.name)}</span>
                  <span className="absolute inset-x-0 bottom-0 h-2.5 bg-laterite" />
                </div>
                <h3 className="mt-4 font-display text-[1.1rem] leading-tight text-(--theme-ink)">{member.name}</h3>
                <p className="mt-1 text-sm text-(--theme-soft)">{t(member.role)}</p>
                <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-(--theme-accent)">{copy.pages.common.since(member.since)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="theme-grafite px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <Kicker>{text.credentials.kicker}</Kicker>
          <h2 data-split="lines" key={text.credentials.title} className="mt-4 font-display text-[2rem] leading-[1.04] text-(--theme-ink) md:text-[2.8rem]">
            {text.credentials.title}
          </h2>
          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {COMPANY.credentials.map((credential, index) => (
              <li
                key={credential.code}
                data-reveal
                style={revealDelay(index * 70)}
                className="cut-corner relative overflow-hidden rounded-b-[1.25rem] rounded-tl-[1.25rem] border border-(--theme-line) bg-(--theme-panel) p-6 [--cut:2.25rem] md:p-8"
              >
                <div className="flex items-start justify-between gap-6">
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-(--theme-accent)">
                    {credential.kind === 'license' ? text.credentials.license : text.credentials.certification}
                  </p>
                  {/* A rubber stamp, so nobody takes the demo numbers as real. */}
                  <span aria-hidden="true" className="grid size-16 shrink-0 -rotate-12 place-items-center rounded-full border-2 border-dashed border-laterite/70 font-mono text-[0.65rem] font-medium tracking-[0.2em] text-laterite">
                    DEMO
                  </span>
                </div>
                <h3 className="mt-2 max-w-[24rem] font-display text-[1.35rem] leading-tight text-(--theme-ink)">{t(credential.title)}</h3>
                <p className="mt-3 text-pretty text-(--theme-soft)">{t(credential.scope)}</p>
                <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-2 border-t border-dashed border-(--theme-line) pt-4 font-mono text-xs">
                  <div>
                    <dt className="sr-only">N.º</dt>
                    <dd className="text-(--theme-ink)">{credential.code}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="text-(--theme-soft)">{text.credentials.validUntil}</dt>
                    <dd className="text-(--theme-ink)">{credential.validUntil}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-mono text-xs text-(--theme-soft)">{text.credentials.note}</p>
        </div>
      </section>

      <section className="theme-areia px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="relative overflow-hidden rounded-[2rem]" data-reveal>
            <Photo photo={safety.photo} sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[4/5] w-full object-cover md:aspect-[4/3] lg:aspect-[4/5]" />
            <CornerTab position="top-left">
              <span className="block rounded-[1rem] bg-[#e7b21f] px-4 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-grafite">{text.safety.kicker}</span>
            </CornerTab>
          </div>
          <div>
            <Kicker>{text.safety.kicker}</Kicker>
            <h2 data-split="lines" key={text.safety.title} className="mt-4 font-display text-[2.2rem] leading-[1.02] text-(--theme-ink) md:text-[3.2rem]">
              {text.safety.title}
            </h2>
            <p data-reveal className="mt-5 max-w-[36rem] text-pretty leading-relaxed text-(--theme-soft) md:text-[1.08rem]">
              {t(safety.intro)}
            </p>
            <dl className="mt-10 grid gap-6 sm:grid-cols-3">
              {safety.stats.map((stat) => (
                <div key={stat.label.pt} data-reveal className="border-t-2 border-(--theme-ink) pt-4">
                  <dd className="font-display text-[2rem] leading-none text-(--theme-ink) md:text-[2.3rem]">
                    <StatCounter value={stat.value} suffix={stat.suffix} />
                  </dd>
                  <dt className="mt-2 text-sm leading-snug text-(--theme-soft)">{t(stat.label)}</dt>
                </div>
              ))}
            </dl>
            <h3 className="mt-12 font-mono text-xs uppercase tracking-[0.14em] text-(--theme-accent)">{text.safety.practicesTitle}</h3>
            <ul className="mt-4 grid gap-3">
              {t(safety.practices).map((practice) => (
                <li key={practice} data-reveal className="flex items-start gap-3 text-(--theme-ink)">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-(--theme-ink) text-(--theme-bg)">
                    <CheckIcon className="size-3.5" />
                  </span>
                  {practice}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <Kicker>{text.press.kicker}</Kicker>
          <h2 data-split="lines" key={text.press.title} className="mt-4 font-display text-[2rem] leading-[1.04] text-(--theme-ink) md:text-[2.8rem]">
            {text.press.title}
          </h2>
          <ul className="mt-10 border-t border-(--theme-line)">
            {PRESS.map((item, index) => (
              <li key={item.title.pt} data-reveal style={revealDelay(index * 60)} className="grid gap-2 border-b border-(--theme-line) py-6 md:grid-cols-[12rem_1fr_10rem] md:items-baseline md:gap-8">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-(--theme-accent)">{item.outlet}</p>
                <p className="font-display text-[1.2rem] leading-snug text-(--theme-ink) md:text-[1.4rem]">{t(item.title)}</p>
                <p className="font-mono text-xs text-(--theme-soft) md:text-right">{monthYear(item.date)}</p>
              </li>
            ))}
          </ul>
          <TransitionLink to={ROUTES.careers} className="cta-arrow mt-12 inline-flex items-center gap-3 font-display text-[1.4rem] text-(--theme-ink) md:text-[1.8rem]">
            <span className="link-underline">
              <span>{text.careersCta}</span>
            </span>
            <ArrowIcon className="cta-arrow-icon size-6" />
          </TransitionLink>
        </div>
      </section>

      <CtaBand title={copy.pages.home.cta.title} body={copy.pages.services.ctaBody} button={copy.pages.services.ctaButton} />
    </main>
  )
}
