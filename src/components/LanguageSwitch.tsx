import { SUPPORTED_LOCALES } from '../locales'
import type { Locale } from '../types/locale.type'

interface LanguageSwitchProps {
  locale: Locale
  label: string
  onChange: (locale: Locale) => void
}

export function LanguageSwitch({ locale, label, onChange }: LanguageSwitchProps) {
  return (
    <div role="group" aria-label={label} className="flex items-center rounded-full border border-grafite/15 bg-cal/70 p-0.5 font-mono text-xs backdrop-blur-sm">
      {SUPPORTED_LOCALES.map((option) => {
        const active = option === locale
        return (
          <button
            key={option}
            type="button"
            lang={option}
            aria-pressed={active}
            onClick={() => onChange(option)}
            className={`min-h-9 min-w-10 rounded-full px-2.5 uppercase transition-colors duration-200 ${
              active ? 'bg-grafite text-cal' : 'text-grafite-soft hover:text-grafite'
            }`}
          >
            {option}
          </button>
        )
      })}
    </div>
  )
}
