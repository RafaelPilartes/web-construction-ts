/**
 * Scroll progress shared between the HTML scroll driver and the WebGL scene.
 * A plain mutable value on purpose: the scene reads it every frame, so it must not trigger React renders.
 */
const progressState = { value: 0 }

export const getSceneProgress = (): number => progressState.value

export const setSceneProgress = (value: number): void => {
  progressState.value = Math.min(1, Math.max(0, value))
}

/** The tween target used by ScrollTrigger's scrub. */
export const sceneProgressTarget = progressState
