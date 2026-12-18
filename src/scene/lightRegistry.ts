import type { Light } from 'three'

export type LightGroup = 'interior' | 'pool' | 'street'

interface RegisteredLight {
  light: Light
  baseIntensity: number
}

/**
 * Lights whose intensity follows the scene mood (day/night) and the walk into the house.
 * Parts register them through `registerLight` as a ref callback; ShowcaseEffects drives them each frame.
 */
const registry: Record<LightGroup, Set<RegisteredLight>> = {
  interior: new Set(),
  pool: new Set(),
  street: new Set(),
}

export const registerLight = (group: LightGroup, baseIntensity: number) => (light: Light | null) => {
  if (!light) return
  const entry = { light, baseIntensity }
  light.intensity = 0
  registry[group].add(entry)
  return () => {
    registry[group].delete(entry)
  }
}

export const setLightGroupLevel = (group: LightGroup, level: number): void => {
  registry[group].forEach(({ light, baseIntensity }) => {
    light.intensity = baseIntensity * level
  })
}
