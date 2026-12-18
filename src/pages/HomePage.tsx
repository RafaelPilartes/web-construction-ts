import { IntroOverlay } from '../components/IntroOverlay'
import { MaterialsSection } from '../components/MaterialsSection'
import { PhaseRail } from '../components/PhaseRail'
import { PhaseSection } from '../components/PhaseSection'
import { ProcessSection } from '../components/ProcessSection'
import { QuoteSection } from '../components/QuoteSection'
import { SceneStage } from '../components/SceneStage'
import { ServicesSection } from '../components/ServicesSection'
import { ShowcaseSection } from '../components/ShowcaseSection'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { WorksSection } from '../components/WorksSection'
import { useHomeViewModel } from '../viewmodels/useHomeViewModel'

export function HomePage() {
  const viewModel = useHomeViewModel()
  const { copy, animated } = viewModel

  return (
    <>
      <IntroOverlay enabled={animated} loadingLabel={copy.scene.loading} progressLabel={copy.scene.progress} onDone={viewModel.finishIntro} />
      <SiteHeader
        copy={copy}
        locale={viewModel.locale}
        onLocaleChange={viewModel.setLocale}
        activePhaseIndex={viewModel.activePhaseIndex}
        showProgress={animated && viewModel.inPhases}
        solid={!animated || !viewModel.inPhases}
      />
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
      <main ref={viewModel.mainRef} id="top" className={`relative z-10 ${animated ? '' : 'pt-20 md:pt-24'}`}>
        <div ref={viewModel.phasesRef}>
          {viewModel.phases.map((phase) => (
            <PhaseSection key={phase.id} phase={phase} eyebrow={copy.intro.eyebrow} phaseOf={copy.rail.phaseOf} animated={animated} />
          ))}
        </div>
        <ShowcaseSection copy={copy.showcase} animated={animated} sectionRef={viewModel.showcaseRef} />
        <div ref={viewModel.contentRef} className="content-themed relative">
          <ServicesSection copy={copy.services} />
          <ProcessSection copy={copy.process} coverAlt={copy.works.coverAlt} />
          <WorksSection copy={copy.works} coverAlt={copy.works.coverAlt} animated={animated} />
          <MaterialsSection copy={copy.materials} />
          <QuoteSection copy={copy.quote} />
        </div>
      </main>
      <SiteFooter copy={copy.footer} />
    </>
  )
}
