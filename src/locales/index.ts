import type { Locale } from '../types/locale.type'
import type { SiteCopy } from '../types/siteCopy.interface'
import { en } from './en'
import { pt } from './pt'

export const LOCALES: Record<Locale, SiteCopy> = { pt, en }
export const DEFAULT_LOCALE: Locale = 'pt'
export const SUPPORTED_LOCALES: readonly Locale[] = ['pt', 'en']
