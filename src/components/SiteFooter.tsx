import type { SiteCopy } from '../types/siteCopy.interface'
import { BrandLogo } from './BrandLogo'

export function SiteFooter({ copy }: { copy: SiteCopy['footer'] }) {
  return (
    <footer className="relative z-10 border-t border-grafite/10 bg-cal px-5 pb-10 pt-14 md:px-10 md:pt-20">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.2fr_1fr_1.2fr] md:gap-14">
        <div>
          <BrandLogo />
          <p className="mt-4 text-grafite-soft">{copy.tagline}</p>
        </div>
        <div>
          <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-grafite-soft">{copy.contactsLabel}</h2>
          <address className="mt-4 space-y-1.5 not-italic text-grafite">
            <p>{copy.email}</p>
            <p className="tabular-nums">{copy.phone}</p>
            <p>{copy.address}</p>
          </address>
          <p className="mt-3 text-sm text-grafite-soft">{copy.contactsNote}</p>
        </div>
        <p className="text-sm leading-relaxed text-grafite-soft md:pt-7">{copy.disclaimer}</p>
      </div>
    </footer>
  )
}
