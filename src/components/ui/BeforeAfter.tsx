import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { useLocalized } from '../../hooks/useLocalized'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { gsap } from '../../services/gsapSetup'
import type { BeforeAfter as BeforeAfterData } from '../../types/content/project.interface'
import { Photo } from './Photo'

interface BeforeAfterProps {
  pair: BeforeAfterData
  /** Accessible name of the divider. */
  label: string
  /** Huge outlined words for each side (the home section uses them; the project page keeps the stage quiet). */
  bigWords?: boolean
  /** The one-off sweep that shows the line moves. Off when the pair was just switched by hand. */
  hint?: boolean
  className?: string
}

const clamp = (value: number) => Math.min(96, Math.max(4, value))

/**
 * Before/after of a work under one vertical divider. The "before" photo is clipped from the right at --split;
 * each side carries its own label and, optionally, its word set huge, so the word travels with its half.
 *
 * A real slider: drag or click anywhere on the photo, arrow keys (Shift for bigger steps), Home and End.
 * Vertical swipes still scroll the page (touch-action: pan-y). The first time it comes into view, the line
 * sweeps a little each way to show it moves; touching it stops the hint at once. Reduced motion: no hint.
 */
export function BeforeAfter({ pair, label, bigWords = false, hint: showHint = true, className = '' }: BeforeAfterProps) {
  const t = useLocalized()
  const reducedMotion = usePrefersReducedMotion()
  const [split, setSplit] = useState(50)
  const stage = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)
  const hint = useRef<gsap.core.Timeline | null>(null)

  const fromPointer = (clientX: number) => {
    const rect = stage.current?.getBoundingClientRect()
    if (rect) setSplit(clamp(((clientX - rect.left) / rect.width) * 100))
  }

  useEffect(() => {
    const element = stage.current
    if (!element || reducedMotion || !showHint) return
    const state = { value: 50 }
    const timeline = gsap.timeline({ paused: true, defaults: { ease: 'power2.inOut', onUpdate: () => setSplit(state.value) } })
    timeline.to(state, { value: 34, duration: 0.8 }).to(state, { value: 64, duration: 0.9 }).to(state, { value: 50, duration: 0.7 })
    hint.current = timeline
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        timeline.play()
      },
      { threshold: 0.55 },
    )
    observer.observe(element)
    return () => {
      observer.disconnect()
      timeline.kill()
      hint.current = null
    }
  }, [reducedMotion, showHint])

  const stopHint = () => {
    hint.current?.kill()
    hint.current = null
  }

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    stopHint()
    dragging.current = true
    event.currentTarget.setPointerCapture(event.pointerId)
    fromPointer(event.clientX)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 2
    const next = { ArrowLeft: split - step, ArrowDown: split - step, ArrowRight: split + step, ArrowUp: split + step, Home: 4, End: 96 }[event.key]
    if (next === undefined) return
    event.preventDefault()
    stopHint()
    setSplit(clamp(next))
  }

  const before = t(pair.beforeLabel)
  const after = t(pair.afterLabel)
  return (
    <div
      ref={stage}
      className={`compare-stage ${className}`}
      style={{ '--split': `${split}%` } as React.CSSProperties}
      onPointerDown={onPointerDown}
      onPointerMove={(event) => dragging.current && fromPointer(event.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <div className="compare-side compare-side--after">
        <Photo photo={pair.after} sizes="(min-width: 1280px) 1200px, 100vw" className="compare-photo" />
        {bigWords && (
          <p className="compare-word compare-word--after" aria-hidden="true" style={{ '--chars': after.length } as React.CSSProperties}>
            {after}
          </p>
        )}
      </div>
      <div className="compare-side compare-side--before">
        <Photo photo={pair.before} sizes="(min-width: 1280px) 1200px, 100vw" className="compare-photo" />
        {bigWords && (
          <p className="compare-word compare-word--before" aria-hidden="true" style={{ '--chars': before.length } as React.CSSProperties}>
            {before}
          </p>
        )}
      </div>
      <p className="compare-label compare-label--before" aria-hidden="true">
        {before}
      </p>
      <p className="compare-label compare-label--after" aria-hidden="true">
        {after}
      </p>
      <div
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(split)}
        aria-valuetext={`${before} ${Math.round(split)}%, ${after} ${Math.round(100 - split)}%`}
        onKeyDown={onKeyDown}
        className="compare-handle"
      >
        <span className="compare-handle__knob" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.7}>
            <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </div>
  )
}
