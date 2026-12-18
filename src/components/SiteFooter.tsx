import type { SiteCopy } from '../types/siteCopy.interface'
import { BrandLogo } from './BrandLogo'

export function SiteFooter({ copy }: { copy: SiteCopy['footer'] }) {
  return (
    <footer className="relative z-10 bg-grafite px-5 pb-10 pt-14 text-cal md:px-10 md:pt-20">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.2fr_1fr_1.2fr] md:gap-14">
        <div>
          <BrandLogo />
          <p className="mt-4 text-cal/65">{copy.tagline}</p>
        </div>
        <div>
          <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-cal/65">{copy.contactsLabel}</h2>
          <address className="mt-4 space-y-1.5 not-italic text-cal">
            <p>{copy.email}</p>
            <p className="tabular-nums">{copy.phone}</p>
            <p>{copy.address}</p>
          </address>
          <p className="mt-3 text-sm text-cal/65">{copy.contactsNote}</p>
        </div>
        <p className="text-sm leading-relaxed text-cal/65 md:pt-7">{copy.disclaimer}</p>
      </div>
    </footer>
  )
}
