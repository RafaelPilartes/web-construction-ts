import { useFrame } from '@react-three/fiber'
import { Color, MathUtils, type Object3D } from 'three'
import { FACADE_COLORS } from '../constants/facadeFinishes.constant'
import { EXPLODE_OFFSETS } from '../constants/orbit.constant'
import { showcaseStore } from '../services/showcaseStore'
import { setLightGroupLevel } from './lightRegistry'
import { MATERIALS } from './materials'
import { easeTowards, sceneAnimatedState } from './sceneAnimatedState'

const NIGHT_RATE = 2.6
const EXPLODE_RATE = 3.2
const FACADE_RATE = 4
const facadeTarget = new Color()

interface ShowcaseEffectsProps {
  levels: { upper: { current: Object3D | null }; roof: { current: Object3D | null } }
}

/**
 * Eases night, exploded view and facade colour towards the targets set by the "A tua casa" controls,
 * and applies them to lights, emissive materials and the storey groups.
 */
export function ShowcaseEffects({ levels }: ShowcaseEffectsProps) {
  useFrame((_, delta) => {
    const step = Math.min(delta, 0.1)
    const state = sceneAnimatedState
    // Night and the exploded view belong to "A tua casa": walking back up into the build turns them off.
    const inShowcase = MathUtils.smoothstep(showcaseStore.exitProgress, 0.55, 0.95)
    state.night = easeTowards(state.night, showcaseStore.night * inShowcase, NIGHT_RATE, step)
    state.exploded = easeTowards(state.exploded, showcaseStore.exploded * inShowcase, EXPLODE_RATE, step)

    facadeTarget.set(FACADE_COLORS[showcaseStore.facade])
    state.facadeColor.lerp(facadeTarget, 1 - Math.exp(-FACADE_RATE * step))
    MATERIALS.render.color.copy(state.facadeColor)

    const exploded = state.exploded
    if (levels.upper.current) levels.upper.current.position.y = exploded * EXPLODE_OFFSETS.upper
    if (levels.roof.current) levels.roof.current.position.y = exploded * EXPLODE_OFFSETS.roof

    const night = state.night
    setLightGroupLevel('interior', Math.max(state.interiorLights, night))
    setLightGroupLevel('pool', night)
    setLightGroupLevel('street', night)
    MATERIALS.glass.emissiveIntensity = night * 0.32
    MATERIALS.water.emissiveIntensity = night * 0.85
    MATERIALS.streetLampHead.emissiveIntensity = night * 2.2
    MATERIALS.lampShade.emissiveIntensity = 0.25 + Math.max(state.interiorLights, night) * 0.9
  })

  return null
}
