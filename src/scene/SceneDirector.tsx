import { useFrame, useThree } from '@react-three/fiber'
import { useRef } from 'react'
import { PerspectiveCamera, Vector3 } from 'three'
import { getSceneProgress } from '../services/sceneProgressService'
import type { CameraState } from '../types/cameraState.interface'

interface SceneDirectorProps {
  cameraState: CameraState
  timelineRef: { current: gsap.core.Timeline | null }
  onFirstFrames?: () => void
  /** Ignore the layout shift that makes room for the text (used for standalone stills). */
  centered?: boolean
}

const FRAMES_BEFORE_READY = 3

/** Each frame: move the build timeline to the scroll progress, then point the camera from the shared camera state. */
export function SceneDirector({ cameraState, timelineRef, onFirstFrames, centered = false }: SceneDirectorProps) {
  const camera = useThree((state) => state.camera)
  const size = useThree((state) => state.size)
  const target = useRef(new Vector3())
  const lastProgress = useRef(-1)
  const lastTimeline = useRef<gsap.core.Timeline | null>(null)
  const framesRendered = useRef(0)

  useFrame(() => {
    const timeline = timelineRef.current
    if (!timeline) return
    const progress = getSceneProgress()
    if (progress !== lastProgress.current || timeline !== lastTimeline.current) {
      lastTimeline.current = timeline
      timeline.progress(progress)
      lastProgress.current = progress
    }

    camera.position.set(cameraState.positionX, cameraState.positionY, cameraState.positionZ)
    target.current.set(cameraState.targetX, cameraState.targetY, cameraState.targetZ)
    camera.lookAt(target.current)
    if (camera instanceof PerspectiveCamera) {
      // Mutating the three.js camera inside useFrame is the intended react-three-fiber pattern (no React state involved).
      // oxlint-disable-next-line react/immutability
      camera.fov = cameraState.fov
      camera.setViewOffset(
        size.width,
        size.height,
        centered ? 0 : cameraState.shiftX * size.width,
        centered ? 0 : cameraState.shiftY * size.height,
        size.width,
        size.height,
      )
    }

    if (framesRendered.current < FRAMES_BEFORE_READY) {
      framesRendered.current += 1
      if (framesRendered.current === FRAMES_BEFORE_READY) onFirstFrames?.()
    }
  })

  return null
}
