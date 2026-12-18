import { PHASE_COUNT } from '../constants/phases.constant'
import type { Locale } from '../types/locale.type'
import type { SiteCopy } from '../types/siteCopy.interface'
import { BrandLogo } from './BrandLogo'
import { LanguageSwitch } from './LanguageSwitch'

interface SiteHeaderProps {
  copy: SiteCopy
  locale: Locale
  onLocaleChange: (locale: Locale) => void
  activePhaseIndex: number
  showProgress: boolean
  /** Over the scene: a soft gradient. Past the build: a solid bar, readable over light and dark sections. */
  solid: boolean
}

const pad = (value: number) => String(value).padStart(2, '0')

export function SiteHeader({ copy, locale, onLocaleChange, activePhaseIndex, showProgress, solid }: SiteHeaderProps) {
  const links = [
    { href: '#top', label: copy.header.nav.build },
    { href: '#your-home', label: copy.header.nav.showcase },
    { href: '#services', label: copy.header.nav.services },
    { href: '#quote', label: copy.header.nav.quote },
  ]
  return (
    <>
      <a
        href="#services"
        className="fixed left-4 top-3 z-50 -translate-y-24 rounded-full bg-grafite px-4 py-2.5 text-sm text-cal transition-transform duration-200 ease-[var(--ease-out-quint)] focus:translate-y-0"
      >
        {copy.header.skipToContent}
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-6 px-5 transition-[background-color,padding,box-shadow] duration-300 ease-[var(--ease-out-quint)] md:px-10 ${
          solid
            ? 'bg-cal/92 py-3 shadow-[0_1px_0_rgba(31,30,27,0.08)] backdrop-blur-md md:py-4'
            : 'bg-gradient-to-b from-cal/85 via-cal/45 to-transparent pb-8 pt-4 md:pb-10 md:pt-6'
        }`}
      >
        <a href="#top" aria-label={copy.header.homeLabel} className="rounded-sm text-grafite">
          <BrandLogo />
        </a>
        <nav aria-label={copy.header.navLabel} className="hidden lg:block">
          <ul className="flex items-center gap-1 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="link-underline inline-flex min-h-9 items-center px-3 text-grafite-soft hover-fine:text-grafite">
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <span
            className={`font-mono text-xs tabular-nums text-grafite-soft transition-opacity duration-200 md:hidden ${showProgress ? 'opacity-100' : 'opacity-0'}`}
            aria-hidden="true"
          >
            {pad(activePhaseIndex + 1)} / {pad(PHASE_COUNT)}
          </span>
          <a
            href="#quote"
            className="press-feedback cta-arrow hidden min-h-10 items-center gap-2 rounded-full bg-grafite px-4 text-sm font-medium text-cal hover-fine:bg-laterite md:inline-flex"
          >
            {copy.header.cta}
            <svg viewBox="0 0 20 20" className="cta-arrow-icon size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 10h11M11 6l4 4-4 4" />
            </svg>
          </a>
          <LanguageSwitch locale={locale} label={copy.header.languageLabel} onChange={onLocaleChange} />
        </div>
      </header>
    </>
  )
}
