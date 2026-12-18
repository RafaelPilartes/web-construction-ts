import { PROJECTS, provinceById, serviceBySlug } from '../content'
import { HOUSE_COVER_SRC } from '../constants/stills.constant'
import { ROUTES, projectRoute } from '../constants/routes.constant'
import { useLocale } from '../hooks/useLocale'
import { useLocalized } from '../hooks/useLocalized'
import { revealDelay } from '../services/revealStyle'
import type { Project } from '../types/content/project.interface'
import { ArrowIcon, ArrowUpRightIcon } from './icons'
import { SectionHeading } from './SectionHeading'
import { TransitionLink } from './TransitionLink'
import { CornerTab } from './ui/CornerTab'
import { Photo } from './ui/Photo'

const FEATURED = PROJECTS.filter((project) => project.featured)

interface WorksSectionProps {
  coverAlt: string
  /** Animated: a pinned strip that slides sideways with the scroll. Otherwise a plain grid. */
  animated: boolean
}

function WorkCard({ project, animated }: { project: Project; animated: boolean }) {
  const t = useLocalized()
  const service = serviceBySlug(project.category)
  return (
    <TransitionLink to={projectRoute(project.slug)} className="group block">
      <figure data-tilt className="tilt-card">
        <div className="tilt-card-surface relative overflow-hidden rounded-2xl bg-(--theme-panel)">
          <Photo
            photo={project.cover}
            sizes="(min-width: 768px) 40vw, 80vw"
            dataAttributes={animated ? { 'data-strip-parallax': '' } : undefined}
            className={`aspect-[4/3] h-auto w-full object-cover ${animated ? 'scale-[1.12]' : ''}`}
          />
          <CornerTab position="bottom-right" className="[--tab-r:1rem]">
            <span className="grid size-11 place-items-center rounded-full bg-(--theme-panel) text-(--theme-ink) transition-transform duration-200 hover-fine:group-hover:-rotate-12">
              <ArrowUpRightIcon />
            </span>
          </CornerTab>
          <span aria-hidden="true" className="tilt-card-glare" />
        </div>
        <figcaption className="mt-4">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-(--theme-soft)">
            {service ? t(service.title) : ''} · {provinceById(project.province)?.name} · {project.year}
          </p>
          <h3 className="mt-1.5 font-display text-[1.3rem] leading-tight text-(--theme-ink) md:text-[1.5rem]">{t(project.title)}</h3>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.1em] text-(--theme-accent)">{t(project.headline)}</p>
        </figcaption>
      </figure>
    </TransitionLink>
  )
}

function AllWorksLink({ label }: { label: string }) {
  return (
    <TransitionLink to={ROUTES.projects} className="press-feedback cta-arrow group flex aspect-[4/3] w-full flex-col justify-between rounded-2xl border border-(--theme-line) p-6 text-(--theme-ink) hover-fine:bg-(--theme-panel)">
      <span className="font-mono text-xs tabular-nums text-(--theme-accent)">{PROJECTS.length}</span>
      <span className="flex items-end justify-between gap-4 font-display text-[1.6rem] leading-tight md:text-[2rem]">
        {label}
        <ArrowIcon className="cta-arrow-icon size-7 shrink-0" />
      </span>
    </TransitionLink>
  )
}

export function WorksSection({ coverAlt, animated }: WorksSectionProps) {
  const { copy } = useLocale()
  const text = copy.pages.home.works

  if (!animated) {
    return (
      <section data-theme="grafite" aria-labelledby="works-title" className="px-5 py-20 md:px-10 md:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading id="works-title" copy={text} layout="split" />
          <ul className="mt-12 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-6">
            {FEATURED.map((project, index) => (
              <li key={project.slug} data-reveal style={revealDelay([0, 70, 120, 150, 170][index] ?? 0)}>
                <WorkCard project={project} animated={false} />
              </li>
            ))}
            <li data-reveal>
              <AllWorksLink label={text.cta} />
            </li>
          </ul>
        </div>
      </section>
    )
  }

  return (
    <section data-theme="grafite" data-flip-target aria-labelledby="works-title" className="relative h-svh overflow-hidden">
      <div data-strip-track className="flex h-full w-max items-center gap-6 px-5 pt-16 md:gap-10 md:px-10">
        <div className="flex w-[86vw] shrink-0 flex-col justify-start gap-8 self-stretch pt-12 md:w-[min(62vw,860px)] md:pt-16">
          <SectionHeading id="works-title" copy={text} />
          <figure className="relative w-full max-w-[34rem]">
            <img
              data-flip-id="house-cover"
              data-flip-role="target"
              src={HOUSE_COVER_SRC}
              width={1600}
              height={1000}
              alt={coverAlt}
              className="relative aspect-[16/9] w-full rounded-2xl object-cover shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]"
            />
            <figcaption className="mt-3 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-(--theme-soft)">{text.coverNote}</figcaption>
          </figure>
        </div>
        {FEATURED.map((project) => (
          <div key={project.slug} className="w-[80vw] shrink-0 md:w-[min(40vw,560px)]">
            <WorkCard project={project} animated />
          </div>
        ))}
        <div className="w-[70vw] shrink-0 md:w-[min(30vw,420px)]">
          <AllWorksLink label={text.cta} />
        </div>
      </div>
      <div className="absolute inset-x-5 bottom-6 h-px bg-(--theme-line) md:inset-x-10 md:bottom-10">
        <div data-strip-progress className="h-full origin-left bg-(--theme-accent)" />
      </div>
    </section>
  )
}
