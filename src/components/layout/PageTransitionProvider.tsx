import { useCallback, useLayoutEffect, useMemo, useRef, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { PageTransitionContext, type PageTransitionValue } from '../../hooks/pageTransitionContext'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { gsap, ScrollTrigger } from '../../services/gsapSetup'
import { jumpToTop, scrollToId } from '../../services/smoothScrollService'
import { BrandSymbol } from '../BrandLogo'

const COVER_S = 0.42
const REVEAL_S = 0.62

/**
 * Page changes happen behind a curtain in the colour of the opening screen: it rises from the bottom, the page
 * swaps and jumps to the top while hidden, then the curtain lifts off the top, like the opening does.
 * Back/forward and reduced motion skip the curtain.
 */
export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const location = useLocation()
  const reducedMotion = usePrefersReducedMotion()
  const curtain = useRef<HTMLDivElement>(null)
  const covering = useRef(false)
  const firstRender = useRef(true)

  const go = useCallback(
    (to: string) => {
      const url = new URL(to, window.location.href)
      const hash = url.hash.slice(1)
      if (url.pathname === window.location.pathname && url.search === window.location.search) {
        if (hash) scrollToId(hash)
        else scrollToId('top')
        return
      }
      if (reducedMotion || !curtain.current) {
        navigate(to)
        return
      }
      if (covering.current) return
      covering.current = true
      gsap
        .timeline()
        .set(curtain.current, { autoAlpha: 1, clipPath: 'inset(100% 0% 0% 0%)' })
        .to(curtain.current, { clipPath: 'inset(0% 0% 0% 0%)', duration: COVER_S, ease: 'power3.inOut' })
        .fromTo('[data-curtain-mark]', { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.25, ease: 'power2.out' }, COVER_S - 0.12)
        .add(() => navigate(to))
    },
    [navigate, reducedMotion],
  )

  // After each page change: jump to the top (or the hash) while hidden, then lift the curtain.
  useLayoutEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    const hash = location.hash.slice(1)
    jumpToTop()
    if (!covering.current) {
      if (hash) requestAnimationFrame(() => scrollToId(hash, true))
      return
    }
    requestAnimationFrame(() => {
      ScrollTrigger.refresh()
      if (hash) scrollToId(hash, true)
      gsap
        .timeline({
          onComplete: () => {
            covering.current = false
          },
        })
        .to('[data-curtain-mark]', { autoAlpha: 0, y: -8, duration: 0.2, ease: 'power2.in' })
        .to(curtain.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: REVEAL_S, ease: 'power3.inOut' }, 0.08)
        .set(curtain.current, { autoAlpha: 0 })
    })
  }, [location.key, location.hash])

  const value = useMemo<PageTransitionValue>(() => ({ go }), [go])

  return (
    <PageTransitionContext.Provider value={value}>
      {children}
      <div ref={curtain} aria-hidden="true" className="invisible fixed inset-0 z-[70] grid place-items-center bg-[#1b1b19] text-cal">
        <div data-curtain-mark className="flex flex-col items-center gap-4">
          <BrandSymbol className="size-14" />
          <span className="h-px w-16 bg-laterite" />
        </div>
      </div>
    </PageTransitionContext.Provider>
  )
}
