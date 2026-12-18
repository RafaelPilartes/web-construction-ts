import { useMemo, useRef } from 'react'
import { useSearchParams } from 'react-router'
import { WorksShowroom } from '../components/projects/WorksShowroom'
import { AngolaMap } from '../components/ui/AngolaMap'
import { CtaBand } from '../components/ui/CtaBand'
import { PageHero } from '../components/ui/PageHero'
import { ProjectCard } from '../components/ui/ProjectCard'
import { ServiceIcon } from '../components/ui/ServiceIcon'
import { PROJECTS, PROVINCES, SERVICES, provinceById, serviceBySlug } from '../content'
import { useLocale } from '../hooks/useLocale'
import { useLocalized } from '../hooks/useLocalized'
import { usePageMotion } from '../hooks/usePageMotion'
import { usePageTitle } from '../hooks/usePageTitle'
import type { ProvinceId } from '../types/content/province.type'

/** Featured works first, then newest first. */
const SORTED = [...PROJECTS].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || b.year - a.year)

export function ProjectsPage() {
  const { copy } = useLocale()
  const t = useLocalized()
  const text = copy.pages.projects
  const [params, setParams] = useSearchParams()
  const type = serviceBySlug(params.get('tipo') ?? '')?.slug ?? null
  const province = provinceById(params.get('provincia') ?? '')?.id ?? null

  const results = useMemo(() => SORTED.filter((project) => (!type || project.category === type) && (!province || project.province === province)), [type, province])

  // Counts follow the other filter, so a chip never promises results that are not there.
  const countsByType = useMemo(() => {
    const counts: Record<string, number> = {}
    SORTED.filter((project) => !province || project.province === province).forEach((project) => {
      counts[project.category] = (counts[project.category] ?? 0) + 1
    })
    return counts
  }, [province])
  const countsByProvince = useMemo(() => {
    const counts: Partial<Record<ProvinceId, number>> = {}
    SORTED.filter((project) => !type || project.category === type).forEach((project) => {
      counts[project.province] = (counts[project.province] ?? 0) + 1
    })
    return counts
  }, [type])
  const provincesWithWork = PROVINCES.filter((item) => PROJECTS.some((project) => project.province === item.id))

  const setFilter = (key: 'tipo' | 'provincia', value: string | null) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true, preventScrollReset: true })
  }

  const ref = useRef<HTMLElement>(null)
  usePageMotion(ref, `${type}-${province}`)
  usePageTitle(text.kicker)

  const chip = (active: boolean) =>
    `press-feedback inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm ${
      active ? 'border-grafite bg-grafite text-cal' : 'border-(--theme-line) text-(--theme-ink) hover-fine:bg-(--theme-panel)'
    }`

  return (
    <main ref={ref} id="conteudo" className="theme-cal relative z-10">
      <PageHero
        crumbs={[{ label: text.kicker }]}
        title={text.title}
        intro={text.intro}
        aside={
          <div className="mx-auto max-w-[26rem] lg:max-w-none">
            <AngolaMap
              title={text.mapTitle}
              counts={countsByProvince}
              selected={province}
              onSelect={(id) => setFilter('provincia', id)}
              dotLabel={(name, count) => `${name}, ${copy.pages.common.projectsCount(count)}`}
            />
            <p className="mt-2 text-center font-mono text-[0.7rem] uppercase tracking-[0.12em] text-(--theme-soft)">{text.mapHint}</p>
          </div>
        }
      />

      <WorksShowroom />

      {/* Filters stay under the header while the grid scrolls. */}
      <div className="sticky top-[60px] z-20 border-y border-(--theme-line) bg-(--theme-bg)/94 px-5 backdrop-blur-md md:top-[68px] md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 py-3">
          <div role="group" aria-label={text.filterType} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0 md:pb-0">
            <button type="button" aria-pressed={!type} onClick={() => setFilter('tipo', null)} className={chip(!type)}>
              {text.all}
            </button>
            {SERVICES.map((service) => {
              const count = countsByType[service.slug] ?? 0
              return (
                <button
                  key={service.slug}
                  type="button"
                  aria-pressed={type === service.slug}
                  disabled={count === 0 && type !== service.slug}
                  onClick={() => setFilter('tipo', type === service.slug ? null : service.slug)}
                  className={`${chip(type === service.slug)} disabled:opacity-35`}
                >
                  <ServiceIcon slug={service.slug} className="size-5" />
                  {t(service.title)}
                  <span className="font-mono text-[0.7rem] tabular-nums opacity-60">{count}</span>
                </button>
              )
            })}
          </div>
          <div className="flex items-center gap-3">
            <label htmlFor="province-filter" className="sr-only">
              {text.filterProvince}
            </label>
            <select
              id="province-filter"
              value={province ?? ''}
              onChange={(event) => setFilter('provincia', event.target.value || null)}
              className={`min-h-11 flex-1 appearance-none md:flex-none md:min-w-64 rounded-full border border-(--theme-line) bg-(--theme-bg) bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2020%2020'%3E%3Cpath%20d='M6%208l4%204%204-4'%20fill='none'%20stroke='%234a4741'%20stroke-width='1.6'%20stroke-linecap='round'/%3E%3C/svg%3E")] bg-[length:1.1rem] bg-[right_0.9rem_center] bg-no-repeat py-2 pl-4 pr-10 text-sm text-(--theme-ink)`}
            >
              <option value="">{text.allProvinces}</option>
              {provincesWithWork.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} ({countsByProvince[item.id] ?? 0})
                </option>
              ))}
            </select>
            <p aria-live="polite" className="shrink-0 font-mono text-xs tabular-nums text-(--theme-soft)">
              {text.results(results.length)}
            </p>
          </div>
        </div>
      </div>

      <section aria-label={text.results(results.length)} className="px-5 pb-24 pt-12 md:px-10 md:pb-40 md:pt-16">
        {results.length === 0 ? (
          <div className="mx-auto grid max-w-xl place-items-center gap-5 py-20 text-center">
            <p className="font-display text-[1.6rem] text-(--theme-ink)">{text.empty}</p>
            <button type="button" onClick={() => setParams(new URLSearchParams(), { replace: true, preventScrollReset: true })} className={chip(true)}>
              {text.clear}
            </button>
          </div>
        ) : (
          // Two columns, the right one dropped by a course, so the grid never reads as a spreadsheet.
          <ul className="mx-auto grid max-w-7xl gap-x-10 gap-y-14 md:grid-cols-2 md:gap-y-20 md:[&>li:nth-child(even)]:translate-y-28">
            {results.map((project, index) => (
              <li key={project.slug} data-reveal>
                <ProjectCard project={project} sizes="(min-width: 768px) 46vw, 100vw" priority={index < 2} tall={index % 3 === 0} />
              </li>
            ))}
          </ul>
        )}
      </section>

      <CtaBand title={copy.pages.services.ctaTitle} body={copy.pages.services.ctaBody} button={copy.pages.services.ctaButton} />
    </main>
  )
}
