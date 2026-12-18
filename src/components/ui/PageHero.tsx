import type { ReactNode } from 'react'
import { ROUTES } from '../../constants/routes.constant'
import { useLocale } from '../../hooks/useLocale'
import { TransitionLink } from '../TransitionLink'

interface Crumb {
  label: string
  href?: string
}

interface PageHeroProps {
  crumbs: Crumb[]
  title: string
  intro?: string
  /** Right column on desktop (an image, figures…); below the text on phones. */
  aside?: ReactNode
  children?: ReactNode
}

/** The opening block of every inner page: breadcrumb, a title that rises line by line, and an intro. */
export function PageHero({ crumbs, title, intro, aside, children }: PageHeroProps) {
  const { copy } = useLocale()
  const trail: Crumb[] = [{ label: copy.pages.common.breadcrumbHome, href: ROUTES.home }, ...crumbs]
  return (
    <header className="px-5 pb-12 pt-28 md:px-10 md:pb-20 md:pt-40">
      <div className={`mx-auto grid max-w-7xl gap-10 ${aside ? 'lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16' : ''}`}>
        <div>
          <nav aria-label="Breadcrumb" data-reveal>
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-(--theme-soft)">
              {trail.map((crumb, index) => (
                <li key={`${crumb.label}-${index}`} className="flex items-center gap-2">
                  {index > 0 && <span aria-hidden="true" className="h-px w-4 bg-(--theme-line)" />}
                  {crumb.href && index < trail.length - 1 ? (
                    <TransitionLink to={crumb.href} className="link-underline hover-fine:text-(--theme-ink)">
                      <span>{crumb.label}</span>
                    </TransitionLink>
                  ) : (
                    <span aria-current={index === trail.length - 1 ? 'page' : undefined} className="text-(--theme-accent)">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <h1 key={title} data-split="lines" className="mt-6 max-w-[16ch] text-balance font-display text-[2.6rem] leading-[0.98] text-(--theme-ink) sm:text-[3.4rem] lg:text-[4.6rem]">
            {title}
          </h1>
          {intro && (
            <p data-reveal className="mt-6 max-w-[44rem] text-pretty text-[1.05rem] leading-relaxed text-(--theme-soft) md:text-[1.15rem]">
              {intro}
            </p>
          )}
          {children}
        </div>
        {aside && <div data-reveal>{aside}</div>}
      </div>
    </header>
  )
}
