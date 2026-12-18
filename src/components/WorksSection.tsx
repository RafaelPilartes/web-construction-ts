import { HOUSE_COVER_SRC, WORK_IMAGE_SIZE, workImagePath } from '../constants/stills.constant'
import { revealDelay } from '../services/revealStyle'
import type { SiteCopy } from '../types/siteCopy.interface'
import { SectionHeading } from './SectionHeading'

interface WorksSectionProps {
  copy: SiteCopy['works']
  coverAlt: string
  /** Animated: a pinned strip that slides sideways with the scroll. Otherwise a plain grid. */
  animated: boolean
}

function WorkCard({ item, index, badge, animated }: { item: SiteCopy['works']['items'][number]; index: number; badge: string; animated: boolean }) {
  return (
    <figure data-tilt className="tilt-card group">
      <div className="tilt-card-surface relative overflow-hidden rounded-2xl bg-(--theme-panel)">
        <img
          data-strip-parallax={animated ? '' : undefined}
          src={workImagePath(index + 1)}
          width={WORK_IMAGE_SIZE.width}
          height={WORK_IMAGE_SIZE.height}
          alt={item.alt}
          decoding="async"
          className={`aspect-[4/3] h-auto w-full object-cover ${animated ? 'scale-[1.12]' : ''}`}
        />
        <span className="absolute left-3 top-3 rounded-full bg-grafite/90 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-cal backdrop-blur-sm">
          {badge}
        </span>
        <span aria-hidden="true" className="tilt-card-glare" />
      </div>
      <figcaption className="mt-4">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-(--theme-soft)">
          {badge} {String(index + 1).padStart(2, '0')}
        </p>
        <h3 className="mt-1.5 font-display text-[1.3rem] leading-tight text-(--theme-ink) md:text-[1.5rem]">{item.title}</h3>
        <p className="mt-2 max-w-[30rem] text-pretty leading-relaxed text-(--theme-soft)">{item.body}</p>
      </figcaption>
    </figure>
  )
}

export function WorksSection({ copy, coverAlt, animated }: WorksSectionProps) {
  if (!animated) {
    return (
      <section data-theme="grafite" aria-labelledby="works-title" className="px-5 py-20 md:px-10 md:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading id="works-title" copy={copy} layout="split" />
          <ul className="mt-12 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-6">
            {copy.items.map((item, index) => (
              <li key={item.title} data-reveal style={revealDelay([0, 70, 120][index] ?? 0)}>
                <WorkCard item={item} index={index} badge={copy.badge} animated={false} />
              </li>
            ))}
          </ul>
          <p className="mt-10 font-mono text-xs text-(--theme-soft)">{copy.note}</p>
        </div>
      </section>
    )
  }

  return (
    <section data-theme="grafite" data-flip-target aria-labelledby="works-title" className="relative h-svh overflow-hidden">
      <div data-strip-track className="flex h-full w-max items-center gap-6 px-5 pt-16 md:gap-10 md:px-10">
        <div className="flex w-[86vw] shrink-0 flex-col justify-center gap-8 md:w-[min(62vw,860px)]">
          <SectionHeading id="works-title" copy={copy} />
          <div className="relative w-full max-w-[34rem]">
            <img
              data-flip-id="house-cover"
              data-flip-role="target"
              src={HOUSE_COVER_SRC}
              width={1600}
              height={1000}
              alt={coverAlt}
              className="relative aspect-[16/9] w-full rounded-2xl object-cover shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]"
            />
          </div>
        </div>
        {copy.items.map((item, index) => (
          <div key={item.title} className="w-[80vw] shrink-0 md:w-[min(40vw,560px)]">
            <WorkCard item={item} index={index} badge={copy.badge} animated />
          </div>
        ))}
        <div className="flex w-[70vw] shrink-0 items-center md:w-[min(28vw,360px)]">
          <p className="font-mono text-xs leading-relaxed text-(--theme-soft)">{copy.note}</p>
        </div>
      </div>
      <div className="absolute inset-x-5 bottom-6 h-px bg-(--theme-line) md:inset-x-10 md:bottom-10">
        <div data-strip-progress className="h-full origin-left bg-(--theme-accent)" />
      </div>
    </section>
  )
}
