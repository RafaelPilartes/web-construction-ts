import { STILL_SIZES, stillPath } from '../constants/stills.constant'

interface PhaseStillProps {
  stopNumber: number
  alt: string
  className?: string
  eager?: boolean
}

/** A frozen frame of the scene at one stop: used for reduced motion, missing WebGL and as the loading poster. */
export function PhaseStill({ stopNumber, alt, className, eager = false }: PhaseStillProps) {
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={stillPath('mobile', stopNumber)} width={STILL_SIZES.mobile.width} height={STILL_SIZES.mobile.height} />
      <img
        src={stillPath('desktop', stopNumber)}
        width={STILL_SIZES.desktop.width}
        height={STILL_SIZES.desktop.height}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={className}
      />
    </picture>
  )
}
