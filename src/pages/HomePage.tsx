import { PhaseRail } from '../components/PhaseRail'
import { PhaseSection } from '../components/PhaseSection'
import { SceneStage } from '../components/SceneStage'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { useHomeViewModel } from '../viewmodels/useHomeViewModel'

export function HomePage() {
  const { copy, locale, setLocale, layout, tier, animated, phases, phasesRef, activePhaseIndex, selectPhase } = useHomeViewModel()

  return (
    <>
      <SiteHeader
        copy={copy}
        locale={locale}
        onLocaleChange={setLocale}
        activePhaseIndex={activePhaseIndex}
        showProgress={animated}
      />
      {animated && (
        <>
          <SceneStage layout={layout} tier={tier} posterAlt={copy.phases.terrain.stillAlt} loadingLabel={copy.scene.loading} />
          <PhaseRail label={copy.rail.label} phases={phases} activeIndex={activePhaseIndex} onSelect={selectPhase} />
        </>
      )}
      <main id="top" className={`relative z-10 ${animated ? '' : 'pt-20 md:pt-24'}`}>
        <div ref={phasesRef}>
          {phases.map((phase) => (
            <PhaseSection
              key={phase.id}
              phase={phase}
              eyebrow={copy.intro.eyebrow}
              phaseOf={copy.rail.phaseOf}
              animated={animated}
            />
          ))}
        </div>
      </main>
      <SiteFooter disclaimer={copy.footer.disclaimer} />
    </>
  )
}
