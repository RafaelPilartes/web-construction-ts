import { useEffect, useRef } from 'react'
import type { DirectionalLight } from 'three'
import { SCENE_COLORS } from '../constants/sceneColors.constant'
import { useSceneQuality } from './sceneQualityContext'

const SHADOW_EXTENT = 13

/** Late-afternoon light: a low, warm sun from the west-southwest, a warm sky and a faint cool fill. */
export function SceneLights() {
  const quality = useSceneQuality()
  const sun = useRef<DirectionalLight>(null)
  const mapSize = quality === 'high' ? 2048 : 1024

  useEffect(() => {
    if (!sun.current) return
    sun.current.target.position.set(0, 0, 0)
    sun.current.target.updateMatrixWorld()
  }, [])

  return (
    <>
      <hemisphereLight args={[SCENE_COLORS.skyLight, SCENE_COLORS.groundLight, 1.25]} />
      <directionalLight
        ref={sun}
        position={[-15, 8.5, 9]}
        color={SCENE_COLORS.sunLight}
        intensity={3.4}
        castShadow
        shadow-mapSize={[mapSize, mapSize]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
        shadow-camera-left={-SHADOW_EXTENT}
        shadow-camera-right={SHADOW_EXTENT}
        shadow-camera-top={SHADOW_EXTENT}
        shadow-camera-bottom={-SHADOW_EXTENT}
        shadow-camera-near={1}
        shadow-camera-far={45}
      />
      <directionalLight position={[10, 6, -9]} color={SCENE_COLORS.fillLight} intensity={0.45} />
    </>
  )
}
