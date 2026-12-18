import { projectRoute } from '../../constants/routes.constant'
import { provinceById, serviceBySlug } from '../../content'
import { useLocale } from '../../hooks/useLocale'
import { useLocalized } from '../../hooks/useLocalized'
import type { Project } from '../../types/content/project.interface'
import { ArrowUpRightIcon } from '../icons'
import { TransitionLink } from '../TransitionLink'
import { CornerTab } from './CornerTab'
import { Photo } from './Photo'

interface ProjectCardProps {
  project: Project
  sizes: string
  /** Taller crop for the first card of a grid. */
  tall?: boolean
  priority?: boolean
}

/**
 * Large portfolio card: the photo carries a tab cut into its corner with the headline figure, and the text sits
 * underneath. The whole card is one link; the photo leans towards the pointer (data-tilt).
 */
export function ProjectCard({ project, sizes, tall = false, priority = false }: ProjectCardProps) {
  const t = useLocalized()
  const { copy } = useLocale()
  const service = serviceBySlug(project.category)
  const province = provinceById(project.province)
  return (
    <TransitionLink to={projectRoute(project.slug)} className="group block" aria-label={`${t(project.title)} · ${copy.pages.common.seeProject}`}>
      <div data-tilt className="tilt-card">
        <div className={`tilt-card-surface relative overflow-hidden rounded-[1.5rem] bg-(--theme-panel) ${tall ? 'aspect-[4/5]' : 'aspect-[4/3]'}`}>
          <Photo
            photo={project.cover}
            sizes={sizes}
            priority={priority}
            className="size-full object-cover transition-transform duration-700 ease-[var(--ease-out-quint)] hover-fine:group-hover:scale-[1.04]"
          />
          <span aria-hidden="true" className="tilt-card-glare" />
          <CornerTab position="bottom-right" className="[--tab-r:1.1rem]">
            <span className="block rounded-[0.9rem] bg-(--theme-panel) px-3.5 py-2.5 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-(--theme-ink)">
              {t(project.headline)}
            </span>
          </CornerTab>
        </div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-(--theme-soft)">
            {service ? t(service.title) : ''} · {province?.name} · {project.year}
          </p>
          <h3 className="mt-1.5 font-display text-[1.35rem] leading-tight text-(--theme-ink) md:text-[1.6rem]">{t(project.title)}</h3>
        </div>
        <span
          aria-hidden="true"
          className="mt-1 grid size-10 shrink-0 place-items-center rounded-full border border-(--theme-line) text-(--theme-ink) transition-[background-color,color,transform] duration-200 ease-[var(--ease-out-quint)] hover-fine:group-hover:-rotate-12 hover-fine:group-hover:bg-(--theme-ink) hover-fine:group-hover:text-(--theme-bg)"
        >
          <ArrowUpRightIcon />
        </span>
      </div>
    </TransitionLink>
  )
}
