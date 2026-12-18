import { useFrame, useThree } from '@react-three/fiber'
import { useRef } from 'react'
import { MathUtils, PerspectiveCamera, Vector3 } from 'three'
import { CAMERA_PATHS } from '../constants/cameraKeyframes.constant'
import { EXPLODED_RADIUS_FACTOR, EXPLODED_TARGET_LIFT, ORBIT_HOME, ORBIT_LIMITS } from '../constants/orbit.constant'
import { getSceneProgress } from '../services/sceneProgressService'
import { showcaseStore } from '../services/showcaseStore'
import type { CameraKeyframe } from '../types/cameraKeyframe.interface'
import type { CameraState } from '../types/cameraState.interface'
import type { SceneLayout } from '../types/sceneLayout.type'
import { easeTowards, sceneAnimatedState } from './sceneAnimatedState'

interface SceneDirectorProps {
  layout: SceneLayout
  cameraState: CameraState
  timelineRef: { current: gsap.core.Timeline | null }
  onFirstFrames?: () => void
  /** Ignore the layout shift that makes room for the text (used for standalone stills). */
  centered?: boolean
}

interface Pose {
  position: Vector3
  target: Vector3
  fov: number
  shiftX: number
  shiftY: number
}

const FRAMES_BEFORE_READY = 3
const ORBIT_RATE = 6
/** Share of the exit spent walking back out through the door before rising to the orbit view. */
const DOOR_SHARE = 0.4

const createPose = (): Pose => ({ position: new Vector3(), target: new Vector3(), fov: 40, shiftX: 0, shiftY: 0 })

const poseFromKeyframe = (pose: Pose, keyframe: CameraKeyframe) => {
  pose.position.set(...keyframe.position)
  pose.target.set(...keyframe.target)
  pose.fov = keyframe.fov
  pose.shiftX = keyframe.shiftX
  pose.shiftY = keyframe.shiftY
}

const blendPoses = (out: Pose, from: Pose, to: Pose, amount: number) => {
  out.position.lerpVectors(from.position, to.position, amount)
  out.target.lerpVectors(from.target, to.target, amount)
  out.fov = MathUtils.lerp(from.fov, to.fov, amount)
  out.shiftX = MathUtils.lerp(from.shiftX, to.shiftX, amount)
  out.shiftY = MathUtils.lerp(from.shiftY, to.shiftY, amount)
}

/**
 * Each frame: move the build timeline to the scroll progress and take the walk pose from it.
 * After the walk, the "A tua casa" section blends the camera back out through the door and up to an orbit
 * that follows the user's drag, within limits.
 */
export function SceneDirector({ layout, cameraState, timelineRef, onFirstFrames, centered = false }: SceneDirectorProps) {
  const camera = useThree((state) => state.camera)
  const size = useThree((state) => state.size)
  const lastProgress = useRef(-1)
  const lastTimeline = useRef<gsap.core.Timeline | null>(null)
  const framesRendered = useRef(0)
  const orbit = useRef({ azimuth: 0, polar: 0, zoom: 1 })
  const poses = useRef({ walk: createPose(), doorstep: createPose(), orbit: createPose(), final: createPose() })

  useFrame((_, delta) => {
    const timeline = timelineRef.current
    if (!timeline) return
    const progress = getSceneProgress()
    if (progress !== lastProgress.current || timeline !== lastTimeline.current) {
      lastTimeline.current = timeline
      timeline.progress(progress)
      lastProgress.current = progress
    }

    const { walk, doorstep, orbit: orbitPose, final } = poses.current
    walk.position.set(cameraState.positionX, cameraState.positionY, cameraState.positionZ)
    walk.target.set(cameraState.targetX, cameraState.targetY, cameraState.targetZ)
    walk.fov = cameraState.fov
    walk.shiftX = cameraState.shiftX
    walk.shiftY = cameraState.shiftY

    const exit = showcaseStore.exitProgress
    if (exit <= 0) {
      blendPoses(final, walk, walk, 0)
    } else {
      const step = Math.min(delta, 0.1)
      const home = ORBIT_HOME[layout]
      const current = orbit.current
      current.azimuth = easeTowards(current.azimuth, MathUtils.clamp(showcaseStore.azimuthOffset, ORBIT_LIMITS.minAzimuth, ORBIT_LIMITS.maxAzimuth), ORBIT_RATE, step)
      current.polar = easeTowards(current.polar, MathUtils.clamp(showcaseStore.polarOffset, ORBIT_LIMITS.minPolar, ORBIT_LIMITS.maxPolar), ORBIT_RATE, step)
      current.zoom = easeTowards(current.zoom, MathUtils.clamp(showcaseStore.zoom, ORBIT_LIMITS.minRadius, ORBIT_LIMITS.maxRadius), ORBIT_RATE, step)

      const exploded = sceneAnimatedState.exploded
      const radius = home.radius * current.zoom * MathUtils.lerp(1, EXPLODED_RADIUS_FACTOR, exploded)
      const azimuth = home.azimuth + current.azimuth
      const polar = home.polar + current.polar
      orbitPose.target.set(home.target[0], home.target[1] + exploded * EXPLODED_TARGET_LIFT, home.target[2])
      orbitPose.position.set(
        orbitPose.target.x + radius * Math.sin(polar) * Math.sin(azimuth),
        orbitPose.target.y + radius * Math.cos(polar),
        orbitPose.target.z + radius * Math.sin(polar) * Math.cos(azimuth),
      )
      orbitPose.fov = home.fov
      orbitPose.shiftX = home.shiftX
      orbitPose.shiftY = home.shiftY

      poseFromKeyframe(doorstep, CAMERA_PATHS[layout].doorstep)
      if (exit < DOOR_SHARE) {
        blendPoses(final, walk, doorstep, MathUtils.smoothstep(exit / DOOR_SHARE, 0, 1))
      } else {
        blendPoses(final, doorstep, orbitPose, MathUtils.smootherstep((exit - DOOR_SHARE) / (1 - DOOR_SHARE), 0, 1))
      }
    }

    camera.position.copy(final.position)
    camera.lookAt(final.target)
    if (camera instanceof PerspectiveCamera) {
      camera.fov = final.fov
      camera.setViewOffset(
        size.width,
        size.height,
        centered ? 0 : final.shiftX * size.width,
        centered ? 0 : final.shiftY * size.height,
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
