import { useRef, useState } from 'react'
import { gsap, SplitText, useGSAP } from '../services/gsapSetup'

const SEEN_KEY = 'soleira.intro.seen'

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
    // Storage blocked: the intro simply plays again next time.
  }
}

interface IntroOverlayProps {
  enabled: boolean
  label: string
  onDone: () => void
}

/**
 * Short opening, once per session: the doorway is drawn, the late light falls through it, the threshold
 * stone slides in under it, the wordmark rises, and the curtain lifts off the page. About 1.8 s in total.
 */
export function IntroOverlay({ enabled, label, onDone }: IntroOverlayProps) {
  const [visible] = useState(() => enabled && !alreadySeen())
  const [finished, setFinished] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!visible) {
        onDone()
        return
      }
      const wordmark = SplitText.create('[data-intro-word]', { type: 'chars', mask: 'chars' })
      const timeline = gsap.timeline({
        defaults: { ease: 'expo.out' },
        onComplete: () => {
          markSeen()
          setFinished(true)
        },
      })
      timeline
        .fromTo('[data-intro-frame]', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, ease: 'power2.inOut' })
        .to('[data-intro-frame]', { fillOpacity: 1, duration: 0.25 }, '-=0.1')
        .fromTo('[data-intro-light]', { scaleY: 0 }, { scaleY: 1, duration: 0.45, transformOrigin: '50% 100%' }, '-=0.15')
        .fromTo('[data-intro-sill]', { scaleX: 0 }, { scaleX: 1, duration: 0.45, transformOrigin: '50% 50%' }, '<')
        .from(wordmark.chars, { yPercent: 110, duration: 0.6, stagger: 0.03 }, '-=0.35')
        .add(() => onDone(), '+=0.12')
        .to(root.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.65, ease: 'power4.inOut' }, '<')
    },
    { scope: root },
  )

  if (!visible || finished) return null

  return (
    <div
      ref={root}
      role="presentation"
      aria-label={label}
      className="fixed inset-0 z-[60] grid place-items-center bg-cal [clip-path:inset(0%_0%_0%_0%)]"
    >
      <div className="flex items-center gap-4 text-grafite">
        <svg viewBox="0 0 48 48" className="size-16 overflow-visible md:size-20" aria-hidden="true">
          <path
            data-intro-frame
            d="M12 38V6h24v32h-6V12H18v26z"
            pathLength={1}
            fill="currentColor"
            fillOpacity={0}
            stroke="currentColor"
            strokeWidth={0.8}
            strokeDasharray="1 1"
            strokeLinejoin="round"
          />
          <path data-intro-light d="M18 27l12-7v18H18z" fill="var(--color-luz)" />
          <rect data-intro-sill x="6" y="40" width="36" height="4" fill="var(--color-laterite)" />
        </svg>
        <span data-intro-word className="font-display text-[2.6rem] leading-none tracking-[-0.03em] [font-stretch:125%] md:text-[3.4rem]">
          soleira
        </span>
      </div>
    </div>
  )
}
