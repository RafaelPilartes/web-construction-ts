import { useEffect, useState } from 'react'
import { SceneStage } from '../components/SceneStage'
import { PHASE_TRANSITIONS } from '../constants/phases.constant'
import type { CaptureMode } from '../services/captureModeService'
import { setSceneProgress } from '../services/sceneProgressService'
import { showcaseStore } from '../services/showcaseStore'

declare global {
  interface Window {
    __sceneReady?: boolean
  }
}

/** Long enough for the eased showcase values (night, explode, facade, orbit) to settle. */
const SHOWCASE_SETTLE_MS = 3200
const STOP_SETTLE_MS = 400

/** Scene only, frozen at one stop or in one "A tua casa" state, for scripts/capture-stills.mjs. Not linked from the site. */
export function CapturePage({ mode }: { mode: CaptureMode }) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (mode.showcase) {
      setSceneProgress(1)
      Object.assign(showcaseStore, {
        exitProgress: 1,
        facade: mode.showcase.facade,
        night: mode.showcase.night ? 1 : 0,
        exploded: mode.showcase.exploded ? 1 : 0,
        azimuthOffset: mode.showcase.azimuth,
        polarOffset: mode.showcase.polar,
        zoom: mode.showcase.zoom,
      })
      return
    }
    setSceneProgress((mode.stopIndex ?? 0) / PHASE_TRANSITIONS)
  }, [mode])

  useEffect(() => {
    if (!ready) return
    const timer = window.setTimeout(
      () => {
        window.__sceneReady = true
      },
      mode.showcase ? SHOWCASE_SETTLE_MS : STOP_SETTLE_MS,
    )
    return () => window.clearTimeout(timer)
  }, [ready, mode.showcase])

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
