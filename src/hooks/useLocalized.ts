import { useCallback } from 'react'
import type { Localized } from '../types/content/localized.type'
import { useLocale } from './useLocale'

/** Picks the current language out of a content value: `const t = useLocalized(); t(service.title)`. */
export const useLocalized = () => {
  const { locale } = useLocale()
  return useCallback(<T,>(value: Localized<T>): T => value[locale], [locale])
}
