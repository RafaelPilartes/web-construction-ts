import { lazy, Suspense, useState } from 'react'
import type { DeviceTier } from '../types/deviceTier.type'
import type { SceneLayout } from '../types/sceneLayout.type'
import { posterPath } from '../constants/stills.constant'
import { SceneErrorBoundary } from './SceneErrorBoundary'

const ConstructionScene = lazy(() => import('../scene/ConstructionScene'))

interface SceneStageProps {
  layout: SceneLayout
  tier: DeviceTier
  posterAlt: string
  loadingLabel: string
  showPoster?: boolean
  showScrim?: boolean
  centered?: boolean
  onReady?: () => void
}

/** Fixed full-screen stage behind the text. Shows a still of the first stop until the 3D scene has drawn. */
export function SceneStage({ layout, tier, posterAlt, loadingLabel, showPoster = true, showScrim = true, centered = false, onReady }: SceneStageProps) {
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  const handleReady = () => {
    setReady(true)
    onReady?.()
  }

  return (
    <div className="stage-sky fixed inset-0 z-0" aria-hidden={ready ? 'true' : undefined}>
      {showPoster && (
        <div
          className={`absolute inset-0 transition-opacity duration-700 ease-[var(--ease-out-quint)] ${ready ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
        >
          <img src={posterPath(layout)} alt={posterAlt} decoding="async" className="size-full object-cover" />
          <p role="status" className="absolute bottom-5 right-5 font-mono text-xs text-grafite-soft md:bottom-8 md:right-10">
            {ready || failed ? '' : loadingLabel}
          </p>
        </div>
      )}
      <SceneErrorBoundary fallback={null} onError={() => setFailed(true)}>
        <Suspense fallback={null}>
          <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}>
            <ConstructionScene layout={layout} tier={tier} onReady={handleReady} centered={centered} />
          </div>
        </Suspense>
      </SceneErrorBoundary>
      {showScrim && (
        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[52vw] bg-gradient-to-r from-cal/80 via-cal/35 to-transparent md:block" />
      )}
    </div>
  )
}
