import { BrandLogo } from './BrandLogo'

export function SiteFooter({ disclaimer }: { disclaimer: string }) {
  return (
    <footer className="relative z-10 border-t border-grafite/10 bg-cal px-5 py-10 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <BrandLogo />
        <p className="max-w-xl text-sm leading-relaxed text-grafite-soft">{disclaimer}</p>
      </div>
    </footer>
  )
}
