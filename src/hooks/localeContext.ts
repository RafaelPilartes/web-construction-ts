import { createContext } from 'react'
import type { Locale } from '../types/locale.type'
import type { SiteCopy } from '../types/siteCopy.interface'

export interface LocaleContextValue {
  locale: Locale
  copy: SiteCopy
  setLocale: (locale: Locale) => void
}

export const LocaleContext = createContext<LocaleContextValue | null>(null)
