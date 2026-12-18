import { PhaseRail } from '../components/PhaseRail'
import { PhaseSection } from '../components/PhaseSection'
import { SceneStage } from '../components/SceneStage'
import { ShowcaseSection } from '../components/ShowcaseSection'
import { WorksSection } from '../components/WorksSection'
import { BeforeAfterSection } from '../components/home/BeforeAfterSection'
import { DecisionsSection } from '../components/home/DecisionsSection'
import { ScrollBand } from '../components/ui/ScrollBand'
import { HomeCtaSection } from '../components/home/HomeCtaSection'
import { HomeServicesSection } from '../components/home/HomeServicesSection'
import { NumbersSection } from '../components/home/NumbersSection'
import { ProcessSection } from '../components/home/ProcessSection'
import { usePageTitle } from '../hooks/usePageTitle'
import { useHomeViewModel } from '../viewmodels/useHomeViewModel'

export function HomePage() {
  const viewModel = useHomeViewModel()
  const { copy, animated } = viewModel
  usePageTitle(copy.meta.title, true)

  return (
    <>
      {animated && (
        <>
          <SceneStage
            layout={viewModel.layout}
            tier={viewModel.tier}
            posterAlt={copy.phases.terrain.stillAlt}
            loadingLabel={copy.scene.loading}
            active={viewModel.sceneActive}
            showScrim={viewModel.inPhases}
          />
          <PhaseRail
            label={copy.rail.label}
            phases={viewModel.phases}
            activeIndex={viewModel.activePhaseIndex}
            onSelect={viewModel.selectPhase}
            visible={viewModel.inPhases}
          />
        </>
      )}
      <main ref={viewModel.mainRef} id="conteudo" className={`relative z-10 ${animated ? '' : 'pt-20 md:pt-24'}`}>
        <div ref={viewModel.phasesRef}>
          {viewModel.phases.map((phase) => (
            <PhaseSection key={phase.id} phase={phase} eyebrow={copy.intro.eyebrow} phaseOf={copy.rail.phaseOf} animated={animated} />
          ))}
        </div>
        <ShowcaseSection copy={copy.showcase} animated={animated} sectionRef={viewModel.showcaseRef} />
        <div ref={viewModel.contentRef} className="content-themed relative">
          <HomeServicesSection />
          <ProcessSection coverAlt={copy.works.coverAlt} />
          <WorksSection coverAlt={copy.works.coverAlt} animated={animated} />
          <div data-theme="grafite">
            <ScrollBand items={copy.pages.home.band} tone="outline" />
          </div>
          <BeforeAfterSection />
          <DecisionsSection />
          <NumbersSection />
          <div data-theme="laterite">
            <ScrollBand items={copy.pages.home.bandSecond} direction={-1} tone="grafite" />
          </div>
          <HomeCtaSection />
        </div>
      </main>
    </>
  )
}
