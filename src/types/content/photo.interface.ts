import type { Localized } from './localized.type'

/**
 * A photo in public/photos/, written as `<file>-sm.webp` (800 px) and `<file>-lg.webp` (1600 px).
 * Landscape photos are 3:2; the founder portrait is 4:5. See scripts/photo-sources.json for credits.
 */
export interface Photo {
  file: string
  alt: Localized
}
