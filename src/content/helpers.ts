import type { Localized } from '../types/content/localized.type'
import type { Photo } from '../types/content/photo.interface'

/** Shorthand for a string in Portuguese and English. */
export const l = (pt: string, en: string): Localized => ({ pt, en })

/** Shorthand for a list in Portuguese and English. */
export const ll = (pt: string[], en: string[]): Localized<string[]> => ({ pt, en })

/** A photo from public/photos/ with its description in both languages. */
export const photo = (file: string, pt: string, en: string): Photo => ({ file, alt: { pt, en } })
