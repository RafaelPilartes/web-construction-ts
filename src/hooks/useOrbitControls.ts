import { useEffect, type RefObject } from 'react'
import { ORBIT_LIMITS } from '../constants/orbit.constant'
import { resetShowcaseView, showcaseStore } from '../services/showcaseStore'

const ROTATE_PER_PIXEL = 0.0075
const TILT_PER_PIXEL = 0.004
const KEY_ROTATE = 0.22
const KEY_TILT = 0.08
const ZOOM_STEP = 0.12

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

export const rotateBy = (azimuth: number, polar: number): void => {
  showcaseStore.azimuthOffset = clamp(showcaseStore.azimuthOffset + azimuth, ORBIT_LIMITS.minAzimuth, ORBIT_LIMITS.maxAzimuth)
  showcaseStore.polarOffset = clamp(showcaseStore.polarOffset + polar, ORBIT_LIMITS.minPolar, ORBIT_LIMITS.maxPolar)
}

export const zoomBy = (direction: 1 | -1): void => {
  showcaseStore.zoom = clamp(showcaseStore.zoom - direction * ZOOM_STEP, ORBIT_LIMITS.minRadius, ORBIT_LIMITS.maxRadius)
}

/**
 * Drag to orbit (mouse: both axes; touch: sideways only, so vertical swipes still scroll the page),
 * two-finger pinch to zoom, and arrow / + / − keys when the surface has focus.
 * The wheel is left alone so the page keeps scrolling.
 */
export const useOrbitControls = (surfaceRef: RefObject<HTMLElement | null>, enabled: boolean): void => {
  useEffect(() => {
    const surface = surfaceRef.current
    if (!enabled || !surface) return
    const pointers = new Map<number, { x: number; y: number }>()
    let pinchDistance = 0

    const distance = () => {
      const [first, second] = [...pointers.values()]
      return Math.hypot(first.x - second.x, first.y - second.y)
    }

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })
      surface.setPointerCapture(event.pointerId)
      surface.dataset.dragging = 'true'
      if (pointers.size === 2) pinchDistance = distance()
    }

    const onPointerMove = (event: PointerEvent) => {
      const previous = pointers.get(event.pointerId)
      if (!previous) return
      const deltaX = event.clientX - previous.x
      const deltaY = event.clientY - previous.y
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })
      if (pointers.size === 2) {
        const next = distance()
        if (pinchDistance > 0) {
          const ratio = pinchDistance / next
          showcaseStore.zoom = clamp(showcaseStore.zoom * ratio, ORBIT_LIMITS.minRadius, ORBIT_LIMITS.maxRadius)
        }
        pinchDistance = next
        return
      }
      const tilt = event.pointerType === 'mouse' ? -deltaY * TILT_PER_PIXEL : 0
      rotateBy(-deltaX * ROTATE_PER_PIXEL, tilt)
    }

    const onPointerEnd = (event: PointerEvent) => {
      pointers.delete(event.pointerId)
      if (pointers.size < 2) pinchDistance = 0
      if (pointers.size === 0) delete surface.dataset.dragging
    }

    const onKeyDown = (event: KeyboardEvent) => {
      const actions: Record<string, () => void> = {
        ArrowLeft: () => rotateBy(KEY_ROTATE, 0),
        ArrowRight: () => rotateBy(-KEY_ROTATE, 0),
        ArrowUp: () => rotateBy(0, -KEY_TILT),
        ArrowDown: () => rotateBy(0, KEY_TILT),
        '+': () => zoomBy(1),
        '=': () => zoomBy(1),
        '-': () => zoomBy(-1),
        '0': () => resetShowcaseView(),
      }
      const action = actions[event.key]
      if (!action) return
      event.preventDefault()
      action()
    }

    surface.addEventListener('pointerdown', onPointerDown)
    surface.addEventListener('pointermove', onPointerMove)
    surface.addEventListener('pointerup', onPointerEnd)
    surface.addEventListener('pointercancel', onPointerEnd)
    surface.addEventListener('keydown', onKeyDown)
    return () => {
      surface.removeEventListener('pointerdown', onPointerDown)
      surface.removeEventListener('pointermove', onPointerMove)
      surface.removeEventListener('pointerup', onPointerEnd)
      surface.removeEventListener('pointercancel', onPointerEnd)
      surface.removeEventListener('keydown', onKeyDown)
    }
  }, [surfaceRef, enabled])
}
