import { LOCALE_STORAGE_KEY } from '../constants/storageKeys.constant'
import { DEFAULT_LOCALE, SUPPORTED_LOCALES } from '../locales'
import type { Locale } from '../types/locale.type'

const isLocale = (value: unknown): value is Locale =>
  typeof value === 'string' && (SUPPORTED_LOCALES as readonly string[]).includes(value)

export const readStoredLocale = (): Locale => {
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY)
    return isLocale(stored) ? stored : DEFAULT_LOCALE
  } catch {
    return DEFAULT_LOCALE
  }
}

export const storeLocale = (locale: Locale): void => {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale)
  } catch {
    // Storage can be blocked (private mode); the choice then lasts for the session only.
  }
}
