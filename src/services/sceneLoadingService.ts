/**
 * Real loading milestones of the 3D scene, reported by SceneStage and ConstructionScene,
 * read by the opening screen to draw its progress line.
 */
export type SceneLoadStage = 'idle' | 'downloading' | 'downloaded' | 'context' | 'ready' | 'failed'

const ORDER: SceneLoadStage[] = ['idle', 'downloading', 'downloaded', 'context', 'ready']

let currentStage: SceneLoadStage = 'idle'
const listeners = new Set<(stage: SceneLoadStage) => void>()

export const getSceneLoadStage = (): SceneLoadStage => currentStage

/** Stages only move forward (a re-render reporting an earlier stage is ignored); `failed` always wins. */
export const reportSceneLoad = (stage: SceneLoadStage): void => {
  if (currentStage === 'failed' || currentStage === stage) return
  if (stage !== 'failed' && ORDER.indexOf(stage) < ORDER.indexOf(currentStage)) return
  currentStage = stage
  listeners.forEach((listener) => listener(stage))
}

export const subscribeSceneLoad = (listener: (stage: SceneLoadStage) => void): (() => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/**
 * Where the progress line may go during each stage: it starts at `from` and eases towards `cap`
 * without passing it, until the next real milestone arrives.
 */
export const STAGE_PROGRESS: Record<SceneLoadStage, { from: number; cap: number }> = {
  idle: { from: 0, cap: 0.08 },
  downloading: { from: 0.08, cap: 0.58 },
  downloaded: { from: 0.62, cap: 0.76 },
  context: { from: 0.8, cap: 0.95 },
  ready: { from: 1, cap: 1 },
  failed: { from: 1, cap: 1 },
}
