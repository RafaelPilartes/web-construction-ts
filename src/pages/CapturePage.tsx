import { useEffect, useState } from 'react'
import { PHASE_TRANSITIONS } from '../constants/phases.constant'
import { SceneStage } from '../components/SceneStage'
import type { CaptureMode } from '../services/captureModeService'
import { setSceneProgress } from '../services/sceneProgressService'

declare global {
  interface Window {
    __sceneReady?: boolean
  }
}

/** Scene only, frozen at one stop, for scripts/capture-stills.mjs. Not linked from the site. */
export function CapturePage({ mode }: { mode: CaptureMode }) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setSceneProgress(mode.stopIndex / PHASE_TRANSITIONS)
  }, [mode.stopIndex])

  useEffect(() => {
    if (!ready) return
    const timer = window.setTimeout(() => {
      window.__sceneReady = true
    }, 400)
    return () => window.clearTimeout(timer)
  }, [ready])

  return (
    <SceneStage
      layout={mode.layout}
      tier="high"
      posterAlt=""
      loadingLabel=""
      showPoster={false}
      showScrim={false}
      centered={mode.centered}
      onReady={() => setReady(true)}
    />
  )
}
