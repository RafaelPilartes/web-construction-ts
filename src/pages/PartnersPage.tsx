import { useRef } from 'react'
import { RollLabel } from '../components/ui/RollLabel'
import { ArrowIcon } from '../components/icons'
import { TransitionLink } from '../components/TransitionLink'
import { CornerTab } from '../components/ui/CornerTab'
import { Kicker } from '../components/ui/Kicker'
import { PageHero } from '../components/ui/PageHero'
import { PartnerLogo } from '../components/ui/PartnerLogo'
import { Photo } from '../components/ui/Photo'
import { PAGE_PHOTOS, PARTNERS } from '../content'
import { ROUTES } from '../constants/routes.constant'
import { useLocale } from '../hooks/useLocale'
import { useLocalized } from '../hooks/useLocalized'
import { usePageMotion } from '../hooks/usePageMotion'
import { usePageTitle } from '../hooks/usePageTitle'
import { revealDelay } from '../services/revealStyle'
import type { Partner } from '../types/content/people.interface'

/**
 * Wall of logos. Tiles are not all the same size: some span two columns, like bigger stones set into a wall. Hovering (or focusing) a tile flips it to show the sector and since when.
 */
function LogoWall({ partners, sinceLabel }: { partners: Partner[]; sinceLabel: (year: number) => string }) {
  const t = useLocalized()
  // Enough wide tiles (two columns each) to close the last row of a four-column wall: 6 logos → 2, 8 → 4.
  const wideCount = (4 - (partners.length % 4)) % 4 || 4
  const step = partners.length / wideCount
  // Every other wide tile moves to the end of its stretch, so they alternate left and right.
  const wideIndexes = new Set(Array.from({ length: wideCount }, (_, index) => Math.round(index * step + (index % 2 ? step - 1 : 0))))
  return (
    <ul className="grid grid-flow-dense grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
      {partners.map((partner, index) => {
        const wide = wideIndexes.has(index)
        return (
          <li key={partner.id} data-reveal style={revealDelay((index % 4) * 50)} className={wide ? 'col-span-2' : ''}>
            <div tabIndex={0} className="logo-tile group relative grid h-32 place-items-center overflow-hidden rounded-[1.25rem] bg-(--theme-panel) px-4 md:h-44 md:px-6 outline-none focus-visible:ring-2 focus-visible:ring-laterite">
              <PartnerLogo id={partner.id} label={partner.name} className={`h-auto max-h-16 text-(--theme-ink) transition-[opacity,transform] duration-300 ease-[var(--ease-out-quint)] group-hover:-translate-y-3 group-hover:opacity-20 group-focus-visible:-translate-y-3 group-focus-visible:opacity-20 ${wide ? 'w-full max-w-[16rem]' : 'w-full max-w-[12rem]'}`} />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full p-4 transition-transform duration-300 ease-[var(--ease-out-quint)] group-hover:translate-y-0 group-focus-visible:translate-y-0">
                <p className="font-display text-[1rem] leading-tight text-(--theme-ink)">{partner.name}</p>
                <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-(--theme-accent)">
                  {t(partner.sector)} · {sinceLabel(partner.since)}
                </p>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export function PartnersPage() {
  const { copy } = useLocale()
  const text = copy.pages.partners
  const ref = useRef<HTMLElement>(null)
  usePageMotion(ref)
  usePageTitle(text.kicker)
  const clients = PARTNERS.filter((partner) => partner.kind === 'client')
  const suppliers = PARTNERS.filter((partner) => partner.kind === 'supplier')

  return (
    <main ref={ref} id="conteudo" className="theme-cal relative z-10">
      <PageHero
        crumbs={[{ label: text.kicker }]}
        title={text.title}
        intro={text.intro}
        aside={
          <div className="relative overflow-hidden rounded-[2rem]">
            <Photo photo={PAGE_PHOTOS.partners} sizes="(min-width: 1024px) 42vw, 100vw" priority className="aspect-[5/4] w-full object-cover" />
            <CornerTab position="bottom-right" className="[--tab-r:1.4rem]">
              <div className="flex gap-6 rounded-[1.2rem] bg-(--theme-panel) px-5 py-4">
                <div>
                  <p className="font-display text-[2.2rem] leading-none text-(--theme-ink)">{clients.length}</p>
                  <p className="mt-1 text-sm text-(--theme-soft)">{text.clients}</p>
                </div>
                <div>
                  <p className="font-display text-[2.2rem] leading-none text-(--theme-ink)">{suppliers.length}</p>
                  <p className="mt-1 max-w-[8rem] text-sm leading-snug text-(--theme-soft)">{text.suppliers.split(' ')[0]}</p>
                </div>
              </div>
            </CornerTab>
          </div>
        }
      />

      <section className="px-5 pb-20 md:px-10 md:pb-28">
        <div className="mx-auto max-w-7xl">
          <Kicker>{text.clients}</Kicker>
          <div className="mt-6">
            <LogoWall partners={clients} sinceLabel={copy.pages.common.since} />
          </div>
        </div>
      </section>

      <section className="theme-areia px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <Kicker>{text.suppliers}</Kicker>
          <div className="mt-6">
            <LogoWall partners={suppliers} sinceLabel={copy.pages.common.since} />
          </div>
          <p className="mt-6 font-mono text-xs text-(--theme-soft)">{text.note}</p>
        </div>
      </section>

      <section className="theme-grafite px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 data-split="lines" key={text.ctaTitle} className="max-w-[20ch] font-display text-[2rem] leading-[1.04] text-(--theme-ink) md:text-[3rem]">
              {text.ctaTitle}
            </h2>
            <p data-reveal className="mt-4 max-w-[34rem] text-(--theme-soft)">
              {text.ctaBody}
            </p>
          </div>
          <TransitionLink to={ROUTES.contact} className="roll-host press-feedback cta-arrow inline-flex min-h-12 shrink-0 items-center gap-2 self-start rounded-full bg-(--theme-cta) px-6 font-medium text-(--theme-cta-ink) md:self-auto">
            <RollLabel>{text.ctaButton}</RollLabel>
            <ArrowIcon className="cta-arrow-icon size-4" />
          </TransitionLink>
        </div>
      </section>
    </main>
  )
}
