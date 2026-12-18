import { Canvas } from '@react-three/fiber'
import { useCallback, useMemo, useRef } from 'react'
import { PCFShadowMap } from 'three'
import { CAMERA_PATHS } from '../constants/cameraKeyframes.constant'
import type { DeviceTier } from '../types/deviceTier.type'
import type { SceneLayout } from '../types/sceneLayout.type'
import { cameraStateFrom } from './buildConstructionTimeline'
import { House } from './House'
import { SceneDirector } from './SceneDirector'
import { SceneLights } from './SceneLights'
import { SceneQualityContext } from './sceneQualityContext'

export interface ConstructionSceneProps {
  layout: SceneLayout
  tier: DeviceTier
  onReady?: () => void
  centered?: boolean
}

/** The single, fixed WebGL scene behind the page. Loaded lazily so the HTML is readable first. */
export default function ConstructionScene({ layout, tier, onReady, centered = false }: ConstructionSceneProps) {
  const firstStop = CAMERA_PATHS[layout].stops[0]
  const cameraState = useMemo(() => cameraStateFrom(firstStop), [firstStop])
  const timelineRef = useRef<gsap.core.Timeline | null>(null)
  const handleTimelineReady = useCallback((timeline: gsap.core.Timeline | null) => {
    timelineRef.current = timeline
  }, [])

  return (
    <SceneQualityContext.Provider value={tier}>
      <Canvas
        shadows={{ type: PCFShadowMap }}
        dpr={tier === 'high' ? [1, 2] : [1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        camera={{ fov: firstStop.fov, near: 0.05, far: 140, position: firstStop.position }}
        aria-hidden="true"
      >
        <SceneLights />
        <House layout={layout} cameraState={cameraState} onTimelineReady={handleTimelineReady} />
        <SceneDirector cameraState={cameraState} timelineRef={timelineRef} onFirstFrames={onReady} centered={centered} />
      </Canvas>
    </SceneQualityContext.Provider>
  )
}
