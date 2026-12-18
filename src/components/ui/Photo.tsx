import { useLocalized } from '../../hooks/useLocalized'
import type { Photo as PhotoData } from '../../types/content/photo.interface'

interface PhotoProps {
  photo: PhotoData
  /** The `sizes` attribute: how wide the image is drawn, so the browser picks 800 or 1600 px. */
  sizes: string
  className?: string
  priority?: boolean
  portrait?: boolean
  /** Extra attributes for motion hooks (data-parallax and such). */
  dataAttributes?: Record<string, string>
}

/** A graded photo from public/photos/, in two widths. */
export function Photo({ photo, sizes, className, priority = false, portrait = false, dataAttributes }: PhotoProps) {
  const t = useLocalized()
  const base = `/photos/${photo.file}`
  return (
    <img
      src={`${base}-lg.webp`}
      srcSet={`${base}-sm.webp ${portrait ? 600 : 800}w, ${base}-lg.webp ${portrait ? 1200 : 1600}w`}
      sizes={sizes}
      width={portrait ? 1200 : 1600}
      height={portrait ? 1500 : 1067}
      alt={t(photo.alt)}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={className}
      {...dataAttributes}
    />
  )
}
