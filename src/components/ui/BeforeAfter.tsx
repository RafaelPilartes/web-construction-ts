import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { useLocalized } from '../../hooks/useLocalized'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { gsap } from '../../services/gsapSetup'
import type { BeforeAfter as BeforeAfterData } from '../../types/content/project.interface'
import { ChevronIcon } from '../icons'
import { Photo } from './Photo'

interface BeforeAfterProps {
  pair: BeforeAfterData
  label: string
}

/**
 * Before/after comparison: the "before" photo is clipped from the right by a handle you drag (pointer, touch or
 * the arrow keys on the hidden range input). Vertical swipes still scroll the page (touch-action: pan-y).
 * The first time it scrolls into view, the handle nudges once to show that it moves.
 */
export function BeforeAfter({ pair, label }: BeforeAfterProps) {
  const t = useLocalized()
  const reducedMotion = usePrefersReducedMotion()
  const [position, setPosition] = useState(50)
  const frame = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const moveTo = (clientX: number) => {
    const rect = frame.current?.getBoundingClientRect()
    if (!rect) return
    setPosition(Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100)))
  }
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    dragging.current = true
    event.currentTarget.setPointerCapture(event.pointerId)
    moveTo(event.clientX)
  }
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) moveTo(event.clientX)
  }
  const stopDragging = () => {
    dragging.current = false
  }

  useEffect(() => {
    const element = frame.current
    if (!element || reducedMotion) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const nudge = { value: 50 }
        gsap
          .timeline({ delay: 0.3 })
          .to(nudge, { value: 32, duration: 0.6, ease: 'power2.inOut', onUpdate: () => setPosition(nudge.value) })
          .to(nudge, { value: 50, duration: 0.7, ease: 'power2.inOut', onUpdate: () => setPosition(nudge.value) })
      },
      { threshold: 0.6 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [reducedMotion])

  const tag = 'absolute top-4 rounded-full bg-grafite/80 px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-cal backdrop-blur-sm'
  return (
    <div>
      <div
        ref={frame}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stopDragging}
        onPointerCancel={stopDragging}
        className="relative aspect-[3/2] cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-[1.75rem] bg-(--theme-panel)"
      >
        <Photo photo={pair.after} sizes="(min-width: 1280px) 1200px, 100vw" className="pointer-events-none absolute inset-0 size-full object-cover" />
        <div className="pointer-events-none absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <Photo photo={pair.before} sizes="(min-width: 1280px) 1200px, 100vw" className="size-full object-cover" />
          <span className={`${tag} left-4`}>{t(pair.beforeLabel)}</span>
        </div>
        <span className={`${tag} right-4 ${position > 82 ? 'opacity-0' : ''} transition-opacity`}>{t(pair.afterLabel)}</span>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-cal shadow-[0_0_0_1px_rgba(31,30,27,0.2)]" style={{ left: `${position}%` }}>
          <span className="absolute left-1/2 top-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cal text-grafite shadow-[0_10px_24px_-8px_rgba(31,30,27,0.6)]">
            <ChevronIcon direction="left" className="size-4" />
            <ChevronIcon className="size-4" />
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={Math.round(position)}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label={label}
          aria-valuetext={`${Math.round(position)}%`}
          className="peer absolute inset-0 size-full cursor-ew-resize opacity-0"
          onPointerDown={(event) => event.preventDefault()}
        />
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-laterite ring-offset-2 peer-focus-visible:ring-2" />
      </div>
    </div>
  )
}
