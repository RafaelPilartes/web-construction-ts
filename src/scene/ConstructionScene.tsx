import { Canvas } from '@react-three/fiber'
import { useCallback, useMemo, useRef } from 'react'
import { PCFShadowMap } from 'three'
import { CAMERA_PATHS } from '../constants/cameraKeyframes.constant'
import { reportSceneLoad } from '../services/sceneLoadingService'
import type { DeviceTier } from '../types/deviceTier.type'
import type { SceneLayout } from '../types/sceneLayout.type'
import { cameraStateFrom } from './buildConstructionTimeline'
import { House } from './House'
import { SceneDirector } from './SceneDirector'
import { SceneEnvironment } from './SceneEnvironment'
import { SceneLights } from './SceneLights'
import { SceneQualityContext } from './sceneQualityContext'

export interface ConstructionSceneProps {
  layout: SceneLayout
  tier: DeviceTier
  onReady?: () => void
  centered?: boolean
  /** False while the scene is fully covered by the page: rendering stops to save battery. */
  active?: boolean
}

/** The single, fixed WebGL scene behind the page. Loaded lazily so the HTML is readable first. */
export default function ConstructionScene({ layout, tier, onReady, centered = false, active = true }: ConstructionSceneProps) {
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
        frameloop={active ? 'always' : 'never'}
        dpr={tier === 'high' ? [1, 2] : [1, 1.5]}
        gl={{ antialias: true, powerPreference: 'high-performance', toneMappingExposure: 0.95 }}
        camera={{ fov: firstStop.fov, near: 0.1, far: 600, position: firstStop.position }}
        aria-hidden="true"
        onCreated={() => reportSceneLoad('context')}
      >
        <SceneEnvironment />
        <SceneLights />
        <House layout={layout} cameraState={cameraState} onTimelineReady={handleTimelineReady} />
        <SceneDirector layout={layout} cameraState={cameraState} timelineRef={timelineRef} onFirstFrames={onReady} centered={centered} />
      </Canvas>
    </SceneQualityContext.Provider>
  )
}
