import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { LocaleContext, type LocaleContextValue } from '../hooks/localeContext'
import { LOCALES } from '../locales'
import { readStoredLocale, storeLocale } from '../services/localeStorageService'
import type { Locale } from '../types/locale.type'

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readStoredLocale)
  const copy = LOCALES[locale]

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    storeLocale(next)
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = copy.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.meta.description)
  }, [locale, copy])

  const value = useMemo<LocaleContextValue>(() => ({ locale, copy, setLocale }), [locale, copy, setLocale])
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}
