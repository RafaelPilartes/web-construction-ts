import { useRef, useState } from 'react'
import { gsap, SplitText, useGSAP } from '../services/gsapSetup'
import {
  getSceneLoadStage,
  STAGE_PROGRESS,
  subscribeSceneLoad,
  type SceneLoadStage,
} from '../services/sceneLoadingService'
import { setScrollPaused } from '../services/smoothScrollService'

const SEEN_KEY = 'soleira.intro.seen'
/** If the 3D still isn't ready by then, open anyway: the page must be readable before the scene loads. */
const HOLD_LIMIT_MS = 4500
/** Door opening of the 48-unit symbol, and its centre (the point the camera "walks" into). */
const OPENING = { x: 18, y: 12, width: 12, height: 26 }
const OPENING_CENTER = { x: OPENING.x + OPENING.width / 2, y: OPENING.y + OPENING.height / 2 }
const SYMBOL_BOTTOM = 44
/** Threshold stone under the door, in symbol units. Animated through its attributes: CSS transforms on SVG
 * children inside the zoom group picked up a wrong origin and left the stone off-centre. */
const SILL = { x: 6, y: 40, width: 36, height: 4 }
const CURTAIN_COLOR = '#1b1b19'
const INTERIOR_COLOR = '#262522'

const alreadySeen = (): boolean => {
  try {
    return window.sessionStorage.getItem(SEEN_KEY) === '1'
  } catch {
    return false
  }
}

const markSeen = (): void => {
  try {
    window.sessionStorage.setItem(SEEN_KEY, '1')
  } catch {
    // Storage blocked: the opening simply plays again next time.
  }
}

interface IntroOverlayProps {
  enabled: boolean
  loadingLabel: string
  progressLabel: string
  onDone: () => void
}

/**
 * Opening screen, once per session. On a dark ground the doorway is drawn and fills, the late light slides
 * in through it and spills onto the floor, the threshold stone settles and the wordmark rises. A hairline under
 * it follows the real loading milestones of the 3D scene. Then the camera walks into the door: the opening
 * grows to fill the screen and the page appears through it. About 2.3 s when the scene is already loaded,
 * up to HOLD_LIMIT_MS (plus the opening) while it is still loading.
 */
export function IntroOverlay({ enabled, loadingLabel, progressLabel, onDone }: IntroOverlayProps) {
  const [visible] = useState(() => enabled && !alreadySeen())
  const [finished, setFinished] = useState(false)
  const [viewport] = useState(() => ({ width: window.innerWidth, height: window.innerHeight }))
  const root = useRef<HTMLDivElement>(null)
  const zoomGroup = useRef<SVGGElement>(null)
  const progressFill = useRef<HTMLDivElement>(null)
  const progressValue = useRef<HTMLSpanElement>(null)
  const progressBar = useRef<HTMLDivElement>(null)

  const symbolScale = Math.min(viewport.width, viewport.height) < 600 ? 1.9 : 2.3
  const centerX = viewport.width / 2
  const centerY = viewport.height * 0.42
  const metaTop = centerY + (SYMBOL_BOTTOM - OPENING_CENTER.y) * symbolScale + 28

  useGSAP(
    () => {
      // The dark ground set in index.html has done its job once the overlay (or the page) is on screen.
      delete document.documentElement.dataset.intro
      if (!visible) {
        onDone()
        return
      }
      setScrollPaused(true)

      const zoom = { value: 1 }
      const applyZoom = () =>
        zoomGroup.current?.setAttribute(
          'transform',
          `scale(${symbolScale * zoom.value}) translate(${-OPENING_CENTER.x} ${-OPENING_CENTER.y})`,
        )
      applyZoom()

      // Progress: jump to each real milestone, then creep towards (never past) the next one.
      const progress = { value: 0 }
      const renderProgress = () => {
        const value = Math.min(1, progress.value)
        if (progressFill.current) progressFill.current.style.transform = `scaleX(${value})`
        if (progressValue.current) progressValue.current.textContent = `${Math.round(value * 100)}%`
        progressBar.current?.setAttribute('aria-valuenow', String(Math.round(value * 100)))
      }
      const tick = (_time: number, deltaMs: number) => {
        const step = Math.min(deltaMs, 100) / 1000
        const { from, cap } = STAGE_PROGRESS[getSceneLoadStage()]
        const catchingUp = progress.value < from
        const target = catchingUp ? from : cap
        const rate = catchingUp ? 10 : 0.9
        progress.value += (target - progress.value) * (1 - Math.exp(-rate * step))
        renderProgress()
      }
      gsap.ticker.add(tick)

      let logoDone = false
      let opened = false
      const isLoaded = (stage: SceneLoadStage) => stage === 'ready' || stage === 'failed'

      const open = () => {
        if (opened) return
        opened = true
        const finalZoom =
          Math.max(
            Math.max(centerX, viewport.width - centerX) / ((OPENING.width / 2) * symbolScale),
            Math.max(centerY, viewport.height - centerY) / ((OPENING.height / 2) * symbolScale),
          ) * 1.1
        gsap
          .timeline({
            // A beat for the line to reach 100% when the scene is really loaded.
            delay: isLoaded(getSceneLoadStage()) ? 0.15 : 0,
            onComplete: () => {
              gsap.ticker.remove(tick)
              markSeen()
              setFinished(true)
            },
          })
          .set(root.current, { pointerEvents: 'none' })
          .to('[data-intro-meta]', { autoAlpha: 0, y: 8, duration: 0.26, ease: 'power2.in' })
          .add(() => {
            setScrollPaused(false)
            onDone()
          }, 0.16)
          .to(zoom, { value: finalZoom, duration: 0.85, ease: 'power3.inOut', onUpdate: applyZoom }, 0.05)
          .to('[data-intro-interior]', { opacity: 0, duration: 0.4, ease: 'power1.out' }, 0.26)
          .to('[data-intro-light], [data-intro-spill]', { opacity: 0, duration: 0.45, ease: 'power1.out' }, 0.3)
      }

      const maybeOpen = () => {
        if (logoDone && isLoaded(getSceneLoadStage())) open()
      }
      const unsubscribe = subscribeSceneLoad(maybeOpen)
      const holdTimer = window.setTimeout(open, HOLD_LIMIT_MS)

      const wordmark = SplitText.create('[data-intro-word]', { type: 'chars', mask: 'chars' })
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .fromTo('[data-intro-meta-progress]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, 0.2)
        .fromTo('[data-intro-frame]', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.65, ease: 'power2.inOut' }, 0)
        .to('[data-intro-frame]', { fillOpacity: 1, duration: 0.28 }, 0.52)
        .fromTo('[data-intro-light-clip]', { attr: { width: 0 } }, { attr: { width: OPENING.width }, duration: 0.5 }, 0.6)
        .fromTo('[data-intro-spill]', { opacity: 0 }, { opacity: 1, duration: 0.55, ease: 'power2.out' }, 0.7)
        .fromTo('[data-intro-sill]', { attr: { x: SILL.x + SILL.width / 2, width: 0 } }, { attr: { x: SILL.x, width: SILL.width }, duration: 0.42 }, 0.7)
        .from(wordmark.chars, { yPercent: 110, duration: 0.5, stagger: 0.03 }, 0.76)
        .call(
          () => {
            logoDone = true
            maybeOpen()
          },
          [],
          1.3,
        )

      return () => {
        gsap.ticker.remove(tick)
        unsubscribe()
        window.clearTimeout(holdTimer)
        setScrollPaused(false)
      }
    },
    { scope: root },
  )

  if (!visible || finished) return null

  return (
    <div ref={root} className="fixed inset-0 z-[60]" aria-busy="true">
      <svg
        className="absolute inset-0 size-full"
        viewBox={`0 0 ${viewport.width} ${viewport.height}`}
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <clipPath id="intro-light-clip">
            <rect data-intro-light-clip x={OPENING.x} y={OPENING.y} width={0} height={OPENING.height} />
          </clipPath>
          <linearGradient id="intro-spill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-luz)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--color-luz)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g transform={`translate(${centerX} ${centerY})`}>
          <g ref={zoomGroup}>
            {/* Everything except the door opening: grows with the zoom until the opening fills the screen. */}
            <path
              fill={CURTAIN_COLOR}
              fillRule="evenodd"
              d={`M-6000 -6000H6000V6000H-6000Z M${OPENING.x} ${OPENING.y}V${OPENING.y + OPENING.height}H${OPENING.x + OPENING.width}V${OPENING.y}Z`}
            />
            <rect data-intro-interior x={OPENING.x} y={OPENING.y} width={OPENING.width} height={OPENING.height} fill={INTERIOR_COLOR} />
            <path data-intro-light d="M18 27l12-7v18H18z" fill="var(--color-luz)" clipPath="url(#intro-light-clip)" />
            <path data-intro-spill d="M18 38H30L41 47.5H7Z" fill="url(#intro-spill)" />
            <path
              data-intro-frame
              d="M12 38V6h24v32h-6V12H18v26z"
              pathLength={1}
              fill="var(--color-cal)"
              fillOpacity={0}
              stroke="var(--color-cal)"
              strokeWidth={0.9}
              strokeDasharray="1 1"
              strokeLinejoin="round"
            />
            <rect data-intro-sill x={SILL.x} y={SILL.y} width={SILL.width} height={SILL.height} fill="var(--color-laterite)" />
          </g>
        </g>
      </svg>

      <div data-intro-meta className="absolute inset-x-0 flex flex-col items-center gap-5 text-cal" style={{ top: metaTop }}>
        <span data-intro-word className="font-display text-[2.1rem] leading-none tracking-[-0.03em] [font-stretch:125%] md:text-[2.6rem]">
          soleira
        </span>
        <div data-intro-meta-progress className="w-60 md:w-64">
          <div
            ref={progressBar}
            role="progressbar"
            aria-label={progressLabel}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={0}
            className="h-px w-full overflow-hidden bg-cal/15"
          >
            <div ref={progressFill} className="h-full w-full origin-left scale-x-0 bg-luz" />
          </div>
          <p className="mt-2.5 flex justify-between gap-4 whitespace-nowrap font-mono text-[0.65rem] uppercase tracking-[0.14em] text-cal/50">
            <span>{loadingLabel}</span>
            <span ref={progressValue} className="tabular-nums text-cal/70">
              0%
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}
