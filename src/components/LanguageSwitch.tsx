import { SUPPORTED_LOCALES } from '../locales'
import type { Locale } from '../types/locale.type'

interface LanguageSwitchProps {
  locale: Locale
  label: string
  onChange: (locale: Locale) => void
}

/** Two-option switch with a sliding indicator (transform only), as in the Emil tab-indicator recipe. */
export function LanguageSwitch({ locale, label, onChange }: LanguageSwitchProps) {
  const activeIndex = SUPPORTED_LOCALES.indexOf(locale)
  return (
    <div role="group" aria-label={label} className="header-chip relative grid grid-cols-2 rounded-full border border-grafite/15 bg-cal/70 p-0.5 font-mono text-xs backdrop-blur-sm">
      <span
        aria-hidden="true"
        data-switch-indicator
        className="absolute inset-y-0.5 left-0.5 w-[calc(50%-0.125rem)] rounded-full bg-grafite transition-transform duration-200 ease-[var(--ease-out-quint)]"
        style={{ transform: `translateX(${activeIndex * 100}%)` }}
      />
      {SUPPORTED_LOCALES.map((option) => {
        const active = option === locale
        return (
          <button
            key={option}
            type="button"
            lang={option}
            aria-pressed={active}
            onClick={() => onChange(option)}
            className={`press-feedback relative min-h-9 min-w-10 rounded-full px-2.5 uppercase ${active ? 'text-cal' : 'text-grafite-soft hover-fine:text-grafite'}`}
          >
            {option}
          </button>
        )
      })}
    </div>
  )
}
