import { useRef, type Ref } from 'react'
import { showcaseStillPath, STILL_SIZES } from '../constants/stills.constant'
import { useOrbitControls } from '../hooks/useOrbitControls'
import type { SceneLayout } from '../types/sceneLayout.type'
import type { SiteCopy } from '../types/siteCopy.interface'
import { useShowcaseViewModel } from '../viewmodels/useShowcaseViewModel'
import { IconButton } from './IconButton'
import { ShowcaseControls } from './ShowcaseControls'

interface ShowcaseSectionProps {
  copy: SiteCopy['showcase']
  animated: boolean
  sectionRef: Ref<HTMLElement>
}

function Heading({ copy }: { copy: SiteCopy['showcase'] }) {
  return (
    <>
      <p className="mb-2 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-laterite md:mb-3 md:text-xs">{copy.kicker}</p>
      <h2 key={copy.title} id="your-home-title" data-split="chars" className="font-display text-[1.75rem] leading-[1.02] text-grafite md:text-[3.4rem]">
        {copy.title}
      </h2>
      <p className="mt-2 max-w-[30rem] text-pretty text-[0.88rem] leading-snug text-grafite-soft md:mt-4 md:text-[1.06rem] md:leading-relaxed">{copy.intro}</p>
    </>
  )
}

/** "A tua casa": the finished house from the same scene, turned by drag, with facade, light and exploded-view options. */
export function ShowcaseSection({ copy, animated, sectionRef }: ShowcaseSectionProps) {
  const viewModel = useShowcaseViewModel()
  const surfaceRef = useRef<HTMLDivElement>(null)
  useOrbitControls(surfaceRef, animated)

  const controls = (
    <ShowcaseControls
      copy={copy}
      facade={viewModel.facade}
      night={viewModel.night}
      exploded={viewModel.exploded}
      onFacadeChange={viewModel.setFacade}
      onNightChange={viewModel.setNight}
      onExplodedChange={viewModel.setExploded}
    />
  )

  if (!animated) {
    const stillOptions = { facade: viewModel.facade, night: viewModel.night, exploded: viewModel.exploded }
    return (
      <section id="your-home" ref={sectionRef} aria-labelledby="your-home-title" className="relative z-10 bg-cal px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Heading copy={copy} />
          <picture>
            <source media="(max-width: 767px)" srcSet={showcaseStillPath('mobile' satisfies SceneLayout, stillOptions)} />
            <img
              src={showcaseStillPath('desktop', stillOptions)}
              width={STILL_SIZES.desktop.width}
              height={STILL_SIZES.desktop.height}
              alt={copy.stillAlt}
              loading="lazy"
              className="mt-8 h-auto w-full rounded-2xl bg-areia"
            />
          </picture>
          <div className="mt-6">{controls}</div>
          <p className="mt-4 text-sm text-grafite-soft">{copy.staticNote}</p>
        </div>
      </section>
    )
  }

  return (
    <section id="your-home" ref={sectionRef} aria-labelledby="your-home-title" className="relative min-h-svh">
      <div
        ref={surfaceRef}
        role="group"
        tabIndex={0}
        aria-label={copy.modelLabel}
        className="orbit-surface absolute inset-0 cursor-grab touch-pan-y select-none data-[dragging]:cursor-grabbing"
      />
      <div className="pointer-events-none relative flex min-h-svh flex-col px-3 pb-3 pt-[4.5rem] md:px-[6vw] md:pb-10 md:pt-32">
        <div className="rounded-2xl bg-cal/90 p-4 shadow-[0_1px_0_rgba(31,30,27,0.06),0_18px_40px_-22px_rgba(31,30,27,0.4)] backdrop-blur-md md:max-w-[29rem] md:rounded-3xl md:p-7">
          <Heading copy={copy} />
          <p className="mt-3 flex items-center gap-2 font-mono text-[0.7rem] text-grafite-soft md:mt-5 md:text-xs">
            <svg viewBox="0 0 20 20" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M3 10h14M3 10l3-3M3 10l3 3M17 10l-3-3M17 10l-3 3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{viewModel.touch ? copy.hintTouch : copy.hint}</span>
          </p>
          {!viewModel.touch && <p className="mt-1.5 hidden pl-6 font-mono text-xs text-grafite-soft/80 lg:block">{copy.keyboardHint}</p>}
        </div>

        {/* The model shows through this window; the zoom buttons sit in its corner. */}
        <div className="relative min-h-[34svh] flex-1">
          <div className="pointer-events-auto absolute bottom-3 right-0 flex gap-2 md:bottom-0">
            <IconButton label={copy.zoomOut} onClick={viewModel.zoomOut}>
              <path d="M5 10h10" />
            </IconButton>
            <IconButton label={copy.zoomIn} onClick={viewModel.zoomIn}>
              <path d="M5 10h10M10 5v10" />
            </IconButton>
            <IconButton label={copy.reset} onClick={viewModel.resetView}>
              <path d="M4.5 10a5.5 5.5 0 1 0 1.6-3.9M4.5 4.5v2.6h2.6" strokeLinejoin="round" />
            </IconButton>
          </div>
        </div>

        <div className="pointer-events-auto rounded-2xl bg-cal/92 p-3 shadow-[0_1px_0_rgba(31,30,27,0.06),0_18px_40px_-18px_rgba(31,30,27,0.45)] backdrop-blur-md md:mt-6 md:self-start md:rounded-3xl md:p-5">
          {controls}
        </div>
      </div>
    </section>
  )
}
