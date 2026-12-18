import { useFrame } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import { Color, type DirectionalLight, type HemisphereLight } from 'three'
import { SCENE_COLORS } from '../constants/sceneColors.constant'
import { sceneAnimatedState } from './sceneAnimatedState'
import { useSceneQuality } from './sceneQualityContext'

const SHADOW_EXTENT = 19
const SUN_DAY = 3.3
const SUN_NIGHT = 0.35

const sunDay = new Color(SCENE_COLORS.sunLight)
const moon = new Color(SCENE_COLORS.moonLight)
const hemiSkyDay = new Color(SCENE_COLORS.hemisphereDay.sky)
const hemiGroundDay = new Color(SCENE_COLORS.hemisphereDay.ground)
const hemiSkyNight = new Color(SCENE_COLORS.hemisphereNight.sky)
const hemiGroundNight = new Color(SCENE_COLORS.hemisphereNight.ground)

/** Late-afternoon light: a low, warm sun from the west-southwest, a warm sky and a faint cool fill. Night swaps in moonlight. */
export function SceneLights() {
  const quality = useSceneQuality()
  const sun = useRef<DirectionalLight>(null)
  const hemisphere = useRef<HemisphereLight>(null)
  const fill = useRef<DirectionalLight>(null)
  const mapSize = quality === 'high' ? 2048 : 1024

  useEffect(() => {
    if (!sun.current) return
    sun.current.target.position.set(-1, 0, 0)
    sun.current.target.updateMatrixWorld()
  }, [])

  useFrame(() => {
    const night = sceneAnimatedState.night
    if (sun.current) {
      sun.current.intensity = SUN_DAY + (SUN_NIGHT - SUN_DAY) * night
      sun.current.color.copy(sunDay).lerp(moon, night)
    }
    if (hemisphere.current) {
      hemisphere.current.intensity = 0.85 - night * 0.45
      hemisphere.current.color.copy(hemiSkyDay).lerp(hemiSkyNight, night)
      hemisphere.current.groundColor.copy(hemiGroundDay).lerp(hemiGroundNight, night)
    }
    if (fill.current) fill.current.intensity = 0.45 * (1 - night)
  })

  return (
    <>
      <hemisphereLight ref={hemisphere} args={[SCENE_COLORS.hemisphereDay.sky, SCENE_COLORS.hemisphereDay.ground, 0.85]} />
      <directionalLight
        ref={sun}
        position={[-22, 13, 14]}
        color={SCENE_COLORS.sunLight}
        intensity={SUN_DAY}
        castShadow
        shadow-mapSize={[mapSize, mapSize]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.035}
        shadow-camera-left={-SHADOW_EXTENT}
        shadow-camera-right={SHADOW_EXTENT}
        shadow-camera-top={SHADOW_EXTENT}
        shadow-camera-bottom={-SHADOW_EXTENT}
        shadow-camera-near={1}
        shadow-camera-far={70}
      />
      <directionalLight ref={fill} position={[14, 8, -12]} color={SCENE_COLORS.fillLight} intensity={0.45} />
    </>
  )
}
