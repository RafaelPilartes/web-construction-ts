import type { Locale } from '../locale.type'

/** A value written once per site language. Content files use it for every visible string. */
export type Localized<T = string> = Record<Locale, T>

/**
 * Every content record carries this flag. `true` means the record was invented for the portfolio demo
 * (Soleira is fictional) and must be replaced or removed before the site is used by a real company.
 */
export interface DemoFlag {
  demo: boolean
}
