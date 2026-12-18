import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { COMPANY } from '../../content'
import { PHASE_COUNT } from '../../constants/phases.constant'
import { contactFormRoute, ROUTES } from '../../constants/routes.constant'
import { useLocale } from '../../hooks/useLocale'
import { useLocalized } from '../../hooks/useLocalized'
import { gsap, useGSAP } from '../../services/gsapSetup'
import type { HeaderState } from '../../services/headerStateStore'
import { setScrollPaused } from '../../services/smoothScrollService'
import { BrandLogo } from '../BrandLogo'
import { ArrowIcon, PhoneIcon, WhatsAppIcon } from '../icons'
import { LanguageSwitch } from '../LanguageSwitch'
import { RollLabel } from '../ui/RollLabel'
import { TransitionLink } from '../TransitionLink'

const pad = (value: number) => String(value).padStart(2, '0')

/** True when `pathname` is the page of `href` or one of its children (/obras/x is inside /obras). */
const isCurrent = (pathname: string, href: string) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`))

/**
 * Shared header. Desktop (≥1280 px): full navigation with the current page underlined. Below that, a menu
 * button opens a full-screen sheet under the header (the header stays on top, so logo, language and close stay
 * where they were).
 */
export function SiteHeader({ state, isHome }: { state: HeaderState; isHome: boolean }) {
  const { copy, locale, setLocale } = useLocale()
  const t = useLocalized()
  const nav = copy.pages.nav
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const links = [
    { href: ROUTES.home, label: nav.home },
    { href: ROUTES.services, label: nav.services },
    { href: ROUTES.projects, label: nav.projects },
    { href: ROUTES.about, label: nav.about },
    { href: ROUTES.partners, label: nav.partners },
    { href: ROUTES.careers, label: nav.careers },
    { href: ROUTES.contact, label: nav.contact },
  ]

  // Over a dark ground (graphite or laterite sections, a dark showroom, the footer) the bar turns dark too.
  // What lies under the bar is read on every scroll frame; the home page's build stops always count as light.
  const [tone, setTone] = useState<'light' | 'dark'>('light')
  useEffect(() => {
    let frame = 0
    const read = () => {
      frame = 0
      const y = 34
      const under = document
        .elementsFromPoint(window.innerWidth / 2, y)
        .find((element) => !element.closest('.site-header, #site-menu, [aria-busy]'))
      const ground = under?.closest<HTMLElement>('[data-header-tone], .theme-grafite, .theme-laterite, footer, [data-theme]')
      let next: 'light' | 'dark' = 'light'
      if (ground?.dataset.headerTone) next = ground.dataset.headerTone === 'dark' ? 'dark' : 'light'
      else if (ground?.matches('.theme-grafite, .theme-laterite, footer')) next = 'dark'
      else if (ground?.dataset.theme === 'grafite' || ground?.dataset.theme === 'laterite') next = 'dark'
      setTone(next)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read)
    }
    read()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    // The showroom changes tone without scrolling: watch attribute changes too.
    const observer = new MutationObserver(onScroll)
    observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['data-header-tone'] })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      observer.disconnect()
    }
  }, [pathname])

  // Close the menu whenever the page changes (back/forward included).
  const [menuPath, setMenuPath] = useState(pathname)
  if (menuPath !== pathname) {
    setMenuPath(pathname)
    setMenuOpen(false)
  }

  useEffect(() => {
    if (!menuOpen) return
    setScrollPaused(true)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    menuRef.current?.querySelector<HTMLElement>('a')?.focus()
    const button = menuButtonRef.current
    return () => {
      window.removeEventListener('keydown', onKey)
      setScrollPaused(false)
      button?.focus()
    }
  }, [menuOpen])

  useGSAP(
    () => {
      if (!menuOpen || !menuRef.current) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap
        .timeline()
        .fromTo(menuRef.current, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: 'power3.inOut' })
        .from('[data-menu-link]', { yPercent: 110, duration: 0.6, ease: 'expo.out', stagger: 0.04 }, 0.2)
        .from('[data-menu-foot]', { autoAlpha: 0, y: 10, duration: 0.4, ease: 'power2.out' }, 0.45)
    },
    { dependencies: [menuOpen], scope: menuRef },
  )

  const solid = menuOpen || !isHome || state.solid
  return (
    <>
      <a
        href={isHome ? '#services' : '#conteudo'}
        className="fixed left-4 top-3 z-50 -translate-y-24 rounded-full bg-grafite px-4 py-2.5 text-sm text-cal transition-transform duration-200 ease-[var(--ease-out-quint)] focus:translate-y-0"
      >
        {isHome ? copy.header.skipToContent : nav.skipToContent}
      </a>
      <header
        data-tone={solid && !menuOpen ? tone : 'light'}
        className={`site-header fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-4 px-5 md:px-10 ${
          solid
            ? 'bg-cal/92 py-3 shadow-[0_1px_0_rgba(31,30,27,0.08)] backdrop-blur-md md:py-3.5'
            : 'bg-gradient-to-b from-cal/85 via-cal/45 to-transparent pb-8 pt-4 md:pb-10 md:pt-6'
        }`}
      >
        <TransitionLink to={ROUTES.home} aria-label={copy.header.homeLabel} className="header-ink rounded-sm text-grafite">
          <BrandLogo />
        </TransitionLink>
        <nav aria-label={nav.label} className="hidden xl:block">
          <ul className="flex items-center gap-0.5 text-[0.92rem]">
            {links.map((link) => {
              const current = isCurrent(pathname, link.href)
              return (
                <li key={link.href}>
                  <TransitionLink
                    to={link.href}
                    aria-current={current ? 'page' : undefined}
                    className={`link-underline inline-flex min-h-9 items-center px-2.5 ${current ? 'is-current header-ink text-grafite' : 'header-soft text-grafite-soft hover-fine:text-grafite'}`}
                  >
                    <span>{link.label}</span>
                  </TransitionLink>
                </li>
              )
            })}
          </ul>
        </nav>
        <div className="flex items-center gap-2.5 md:gap-3">
          {isHome && !menuOpen && (
            <span
              className={`header-soft font-mono text-xs tabular-nums text-grafite-soft transition-opacity duration-200 md:hidden ${state.showProgress ? 'opacity-100' : 'opacity-0'}`}
              aria-hidden="true"
            >
              {pad(state.activePhaseIndex + 1)} / {pad(PHASE_COUNT)}
            </span>
          )}
          <TransitionLink
            to={contactFormRoute()}
            className="header-cta roll-host press-feedback cta-arrow hidden min-h-10 items-center gap-2 rounded-full bg-grafite px-4 text-sm font-medium text-cal md:inline-flex"
          >
            <RollLabel>{nav.quote}</RollLabel>
            <ArrowIcon className="cta-arrow-icon size-4" />
          </TransitionLink>
          <LanguageSwitch locale={locale} label={copy.header.languageLabel} onChange={setLocale} />
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? nav.close : nav.menu}
            onClick={() => setMenuOpen((open) => !open)}
            className="header-chip press-feedback grid size-10 place-items-center rounded-full border border-grafite/15 bg-cal/70 text-grafite backdrop-blur-sm xl:hidden"
          >
            <span aria-hidden="true" className="relative block h-3 w-4">
              <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-200 ${menuOpen ? 'top-[5px] rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-200 ${menuOpen ? 'top-[5px] -rotate-45' : 'top-[10px]'}`} />
            </span>
          </button>
        </div>
      </header>

      {menuOpen && (
        <div ref={menuRef} id="site-menu" role="dialog" aria-modal="true" aria-label={nav.label} className="fixed inset-0 z-[29] flex flex-col overflow-y-auto bg-grafite px-5 pb-8 pt-24 text-cal md:px-10">
          <nav aria-label={nav.label} className="flex-1">
            <ol className="grid gap-1">
              {links.map((link, index) => {
                const current = isCurrent(pathname, link.href)
                return (
                  <li key={link.href} className="overflow-hidden">
                    <TransitionLink
                      data-menu-link
                      to={link.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={current ? 'page' : undefined}
                      className="flex items-baseline gap-4 py-1.5"
                    >
                      <span className="w-7 font-mono text-xs tabular-nums text-cal/45">{pad(index + 1)}</span>
                      <span className={`font-display text-[2.1rem] leading-none sm:text-[2.6rem] ${current ? 'text-luz' : 'text-cal'}`}>{link.label}</span>
                      {current && <span aria-hidden="true" className="size-2 -translate-y-1.5 rounded-full bg-laterite" />}
                    </TransitionLink>
                  </li>
                )
              })}
            </ol>
          </nav>
          <div data-menu-foot className="mt-10 grid gap-5 border-t border-cal/15 pt-6">
            <div className="flex flex-wrap gap-3">
              <TransitionLink
                to={contactFormRoute()}
                onClick={() => setMenuOpen(false)}
                className="press-feedback inline-flex min-h-11 items-center gap-2 rounded-full bg-laterite px-5 text-sm font-medium text-cal"
              >
                {nav.quote}
                <ArrowIcon className="size-4" />
              </TransitionLink>
              <a href={COMPANY.contacts.phone.href} className="press-feedback inline-flex min-h-11 items-center gap-2 rounded-full border border-cal/20 px-4 text-sm">
                <PhoneIcon className="size-4" />
                <span className="tabular-nums">{COMPANY.contacts.phone.display}</span>
              </a>
              <a href={COMPANY.contacts.whatsapp.href} target="_blank" rel="noreferrer" className="press-feedback inline-flex min-h-11 items-center gap-2 rounded-full border border-cal/20 px-4 text-sm">
                <WhatsAppIcon className="size-4" />
                {copy.pages.common.whatsapp}
              </a>
            </div>
            <p className="text-sm text-cal/60">{t(COMPANY.tagline)}</p>
          </div>
        </div>
      )}
    </>
  )
}
