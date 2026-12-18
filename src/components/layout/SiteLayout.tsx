import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import { ROUTES } from '../../constants/routes.constant'
import { useLenisScroll } from '../../hooks/useLenisScroll'
import { useLocale } from '../../hooks/useLocale'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { useStore } from '../../services/createStore'
import { DEFAULT_HEADER_STATE, headerStateStore } from '../../services/headerStateStore'
import { introDoneStore } from '../../services/introStore'
import { isWebGLAvailable } from '../../services/webglSupportService'
import { IntroOverlay } from '../IntroOverlay'
import { PageTransitionProvider } from './PageTransitionProvider'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'
import { WhatsAppButton } from './WhatsAppButton'

/**
 * Shell shared by every page. The opening screen lives here, so it plays once per full page load and never on
 * in-site navigation. On the home page it follows the 3D loading; on any other page it only draws the logo.
 * The home page drives its own smooth scrolling (it is tied to the 3D); the other pages get it here.
 */
export function SiteLayout() {
  const { copy } = useLocale()
  const { pathname } = useLocation()
  const isHome = pathname === ROUTES.home
  const reducedMotion = usePrefersReducedMotion()
  const [startedOnHome] = useState(isHome)
  const [webglAvailable] = useState(isWebGLAvailable)
  const headerState = useStore(headerStateStore)

  useLenisScroll(!reducedMotion && !isHome)

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  }, [])

  return (
    <PageTransitionProvider>
      <IntroOverlay
        enabled={!reducedMotion && (!startedOnHome || webglAvailable)}
        waitForScene={startedOnHome}
        loadingLabel={copy.scene.loading}
        progressLabel={copy.scene.progress}
        onDone={() => introDoneStore.set(true)}
      />
      <SiteHeader state={isHome ? headerState : DEFAULT_HEADER_STATE} isHome={isHome} />
      <div id="top" aria-hidden="true" className="absolute top-0" />
      <Outlet />
      <SiteFooter />
      <WhatsAppButton visible={!isHome || headerState.showFloatingContact} />
    </PageTransitionProvider>
  )
}
