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
}

const pad = (value: number) => String(value).padStart(2, '0')

export function SiteHeader({ copy, locale, onLocaleChange, activePhaseIndex, showProgress }: SiteHeaderProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between bg-gradient-to-b from-cal/85 via-cal/45 to-transparent px-5 pb-8 pt-4 md:px-10 md:pb-10 md:pt-6">
      <a href="#top" aria-label={copy.header.homeLabel} className="rounded-sm text-grafite">
        <BrandLogo />
      </a>
      <div className="flex items-center gap-3">
        {showProgress && (
          <span className="font-mono text-xs tabular-nums text-grafite-soft md:hidden" aria-hidden="true">
            {pad(activePhaseIndex + 1)} / {pad(PHASE_COUNT)}
          </span>
        )}
        <LanguageSwitch locale={locale} label={copy.header.languageLabel} onChange={onLocaleChange} />
      </div>
    </header>
  )
}
