import { useRef, useState } from 'react'
import { useParams } from 'react-router'
import { ArrowIcon } from '../components/icons'
import { TransitionLink } from '../components/TransitionLink'
import { AngolaMap } from '../components/ui/AngolaMap'
import { BeforeAfter } from '../components/ui/BeforeAfter'
import { CtaBand } from '../components/ui/CtaBand'
import { Kicker } from '../components/ui/Kicker'
import { Lightbox } from '../components/ui/Lightbox'
import { Photo } from '../components/ui/Photo'
import { ScrollBand } from '../components/ui/ScrollBand'
import { ROUTES, projectRoute, serviceRoute } from '../constants/routes.constant'
import { PROJECTS, projectBySlug, provinceById, serviceBySlug } from '../content'
import { useLocale } from '../hooks/useLocale'
import { useLocalized } from '../hooks/useLocalized'
import { usePageMotion } from '../hooks/usePageMotion'
import { usePageTitle } from '../hooks/usePageTitle'
import { revealDelay } from '../services/revealStyle'
import type { Project } from '../types/content/project.interface'
import { NotFoundPage } from './NotFoundPage'

export function ProjectPage() {
  const { slug = '' } = useParams()
  const project = projectBySlug(slug)
  if (!project) return <NotFoundPage />
  return <ProjectView key={project.slug} project={project} />
}

function ProjectView({ project }: { project: Project }) {
  const { copy } = useLocale()
  const t = useLocalized()
  const text = copy.pages.project
  const service = serviceBySlug(project.category)
  const province = provinceById(project.province)
  // The cover already opens the page: the gallery only repeats it when there is little else to show.
  const photos = project.gallery.length >= 2 ? project.gallery : [project.cover, ...project.gallery]
  const [openPhoto, setOpenPhoto] = useState<number | null>(null)
  const ref = useRef<HTMLElement>(null)
  usePageMotion(ref)
  usePageTitle(t(project.title))

  const index = PROJECTS.findIndex((item) => item.slug === project.slug)
  const next = PROJECTS[(index + 1) % PROJECTS.length]

  const facts = [
    { label: text.service, value: service ? t(service.title) : '' },
    { label: text.location, value: `${project.place}, ${province?.name ?? ''}` },
    { label: text.year, value: String(project.year) },
    ...project.specs.map((spec) => ({ label: t(spec.label), value: t(spec.value) })),
  ]

  return (
    <main ref={ref} id="conteudo" className="theme-cal relative z-10">
      <header className="px-5 pt-24 md:px-10 md:pt-32">
        <div className="mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" data-reveal>
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-(--theme-soft)">
              <li>
                <TransitionLink to={ROUTES.projects} className="link-underline hover-fine:text-(--theme-ink)">
                  <span>← {text.back}</span>
                </TransitionLink>
              </li>
              {service && (
                <li className="flex items-center gap-2">
                  <span aria-hidden="true" className="h-px w-4 bg-(--theme-line)" />
                  <TransitionLink to={`${ROUTES.projects}?tipo=${service.slug}`} className="link-underline text-(--theme-accent)">
                    <span>{t(service.title)}</span>
                  </TransitionLink>
                </li>
              )}
            </ol>
          </nav>

          {/* The title lives in a panel cut into the cover photo (on phones it sits under it). */}
          <div className="relative mt-6 overflow-hidden rounded-[2rem]">
            <Photo photo={project.cover} sizes="(min-width: 1280px) 1280px, 100vw" priority className="aspect-[4/3] w-full object-cover md:aspect-[21/10]" />
            <div className="corner-tab corner-tab--bottom-left [--tab-r:1.6rem] max-md:!static max-md:!p-0 max-md:before:hidden max-md:after:hidden md:max-w-[min(46rem,70%)]">
              <div className="rounded-[1.4rem] bg-(--theme-bg) pt-6 md:px-8 md:pb-2 md:pt-8">
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-(--theme-accent)">
                  {project.place} · {province?.name} · {project.year}
                </p>
                <h1 key={t(project.title)} data-split="lines" className="mt-3 text-balance font-display text-[2.3rem] leading-[0.98] text-(--theme-ink) md:text-[3.6rem]">
                  {t(project.title)}
                </h1>
                <p className="mt-4 inline-flex rounded-full border border-(--theme-line) px-3 py-1.5 font-mono text-xs uppercase tracking-[0.1em] text-(--theme-ink)">
                  {t(project.headline)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div>
            <p data-reveal className="max-w-[40rem] text-pretty font-display text-[1.45rem] leading-[1.3] text-(--theme-ink) md:text-[1.9rem]">
              {t(project.summary)}
            </p>
            <div className="mt-14 grid gap-10 md:grid-cols-2">
              <div data-reveal>
                <h2 className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-(--theme-accent)">
                  <span className="grid size-7 place-items-center rounded-full border border-(--theme-accent) text-[0.7rem]">1</span>
                  {text.challenge}
                </h2>
                <p className="mt-4 text-pretty leading-relaxed text-(--theme-soft)">{t(project.challenge)}</p>
              </div>
              <div data-reveal style={revealDelay(90)}>
                <h2 className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-(--theme-accent)">
                  <span className="grid size-7 place-items-center rounded-full bg-(--theme-accent) text-[0.7rem] text-(--theme-bg)">2</span>
                  {text.solution}
                </h2>
                <p className="mt-4 text-pretty leading-relaxed text-(--theme-soft)">{t(project.solution)}</p>
              </div>
            </div>
          </div>

          {/* Fact sheet, styled like the title block of a drawing sheet. */}
          <aside data-reveal className="lg:sticky lg:top-28 lg:self-start">
            <div className="cut-corner rounded-b-[1.5rem] rounded-tl-[1.5rem] bg-grafite p-6 text-cal [--cut:2rem] md:p-8">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-luz">{text.specsTitle}</h2>
              <dl className="mt-5 divide-y divide-cal/12">
                {facts.map((fact) => (
                  <div key={fact.label} className="grid grid-cols-[8.5rem_1fr] gap-4 py-3 text-sm">
                    <dt className="text-cal/60">{fact.label}</dt>
                    <dd className="text-cal">{fact.label === text.service && service ? <TransitionLink to={serviceRoute(service.slug)} className="link-underline"><span>{fact.value}</span></TransitionLink> : fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </section>

      {project.beforeAfter && (
        <ScrollBand items={[project.place, province?.name ?? '', String(project.year), t(project.headline), service ? t(service.title) : '']} tone="outline" />
      )}
      {project.beforeAfter && (
        <section className="theme-grafite px-5 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <Kicker>{text.beforeAfter}</Kicker>
                <h2 data-split="lines" key={`${project.slug}-ba`} className="mt-4 font-display text-[2rem] leading-[1.04] text-(--theme-ink) md:text-[2.8rem]">
                  {t(project.beforeAfter.beforeLabel)} / {t(project.beforeAfter.afterLabel)}
                </h2>
              </div>
              <p className="font-mono text-xs text-(--theme-soft)">{text.beforeAfterHint}</p>
            </div>
            <div data-reveal className="mt-10">
              <BeforeAfter pair={project.beforeAfter} label={text.sliderLabel} />
            </div>
          </div>
        </section>
      )}

      <section className="px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <Kicker>{text.gallery}</Kicker>
          <ul className={`mt-8 grid gap-4 md:gap-6 ${photos.length > 2 ? 'md:grid-cols-[1.5fr_1fr] md:grid-rows-2' : photos.length === 2 ? 'md:grid-cols-[1.4fr_1fr] md:items-end' : ''}`}>
            {photos.map((item, photoIndex) => (
              <li key={`${item.file}-${photoIndex}`} data-reveal style={revealDelay(photoIndex * 70)} className={photos.length > 2 && photoIndex === 0 ? 'md:row-span-2' : ''}>
                <button
                  type="button"
                  onClick={() => setOpenPhoto(photoIndex)}
                  aria-label={text.openPhoto(photoIndex + 1, photos.length)}
                  className="group relative block size-full overflow-hidden rounded-[1.5rem]"
                >
                  <Photo
                    photo={item}
                    sizes="(min-width: 768px) 55vw, 100vw"
                    className={`w-full object-cover transition-transform duration-700 ease-[var(--ease-out-quint)] hover-fine:group-hover:scale-[1.03] ${
                      photos.length > 2 && photoIndex === 0 ? 'aspect-[4/3] md:aspect-auto md:h-full' : 'aspect-[3/2]'
                    }`}
                  />
                  <span aria-hidden="true" className="absolute bottom-3 right-3 rounded-full bg-grafite/75 px-2.5 py-1 font-mono text-[0.65rem] tabular-nums text-cal backdrop-blur-sm">
                    {String(photoIndex + 1).padStart(2, '0')}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-4 font-mono text-[0.7rem] text-(--theme-soft)">{text.photoNote}</p>
        </div>
      </section>

      <section className="theme-areia px-5 py-20 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1fr_1.1fr]">
          <div>
            <Kicker>{text.mapTitle}</Kicker>
            <h2 data-split="lines" key={`${project.slug}-map`} className="mt-4 font-display text-[2.2rem] leading-[1.02] text-(--theme-ink) md:text-[3rem]">
              {project.place}, {province?.name}
            </h2>
            <p data-reveal className="mt-4 text-(--theme-soft)">
              {province ? `${province.capital} · ${Math.abs(province.lat).toFixed(1)}° S, ${province.lon.toFixed(1)}° E` : ''}
            </p>
          </div>
          {province && (
            <div data-reveal className="mx-auto w-full max-w-[28rem]">
              <AngolaMap title={`${text.mapTitle}: ${project.place}, ${province.name}`} pin={{ lon: province.lon, lat: province.lat, label: project.place }} />
            </div>
          )}
        </div>
      </section>

      <section className="px-5 py-16 md:px-10 md:py-20">
        <TransitionLink to={projectRoute(next.slug)} className="group mx-auto grid max-w-7xl items-center gap-6 md:grid-cols-[1fr_auto]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-(--theme-accent)">{text.nextProject}</p>
            <p className="mt-3 font-display text-[2.2rem] leading-[1] text-(--theme-ink) md:text-[4rem]">
              <span className="link-underline">
                <span>{t(next.title)}</span>
              </span>
            </p>
          </div>
          <div className="relative w-full overflow-hidden rounded-[1.25rem] md:w-72">
            <Photo photo={next.cover} sizes="(min-width: 768px) 18rem, 100vw" className="aspect-[3/2] w-full object-cover transition-transform duration-700 ease-[var(--ease-out-quint)] hover-fine:group-hover:scale-[1.05]" />
            <span className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-full bg-cal text-grafite">
              <ArrowIcon />
            </span>
          </div>
        </TransitionLink>
      </section>

      <CtaBand title={copy.pages.services.ctaTitle} body={copy.pages.services.ctaBody} button={copy.pages.services.ctaButton} service={project.category} />

      <Lightbox photos={photos} index={openPhoto} onChange={setOpenPhoto} labels={{ close: text.closePhoto, previous: text.previousPhoto, next: text.nextPhoto }} />
    </main>
  )
}
