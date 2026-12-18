import { Color } from 'three'
import { SCENE_COLORS } from '../constants/sceneColors.constant'

/**
 * Current, eased values the scene renders with. Timeline and ShowcaseEffects write them;
 * lights, sky and materials read them every frame.
 */
export const sceneAnimatedState = {
  /** Interior lamps switched on by the walk into the living room (timeline-driven). */
  interiorLights: 0,
  /** 0 = late afternoon, 1 = night. */
  night: 0,
  /** 0 = assembled, 1 = storeys lifted apart. */
  exploded: 0,
  facadeColor: new Color(SCENE_COLORS.render),
}

/** Frame-rate independent easing towards a target. */
export const easeTowards = (current: number, target: number, rate: number, delta: number): number =>
  current + (target - current) * (1 - Math.exp(-rate * delta))
