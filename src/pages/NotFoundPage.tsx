import { useRef } from 'react'
import { RollLabel } from '../components/ui/RollLabel'
import { TransitionLink } from '../components/TransitionLink'
import { ArrowIcon } from '../components/icons'
import { ROUTES } from '../constants/routes.constant'
import { useLocale } from '../hooks/useLocale'
import { usePageMotion } from '../hooks/usePageMotion'
import { usePageTitle } from '../hooks/usePageTitle'

export function NotFoundPage() {
  const { copy } = useLocale()
  const text = copy.pages.notFound
  const ref = useRef<HTMLElement>(null)
  usePageMotion(ref)
  usePageTitle(text.title)
  return (
    <main ref={ref} id="conteudo" className="theme-cal relative z-10 grid min-h-[80svh] place-items-center px-5 pb-20 pt-32 md:px-10">
      <div className="max-w-2xl text-center">
        <p data-reveal className="font-mono text-xs uppercase tracking-[0.14em] text-(--theme-accent)">{text.kicker}</p>
        {/* An unfinished doorway: the lintel is missing. */}
        <svg viewBox="0 0 48 48" className="mx-auto mt-8 size-24 text-grafite" aria-hidden="true">
          <path d="M12 38V14h6v24zM30 38V14h6v24z" fill="currentColor" />
          <path d="M12 9h24" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
          <rect x="6" y="40" width="36" height="4" fill="var(--color-laterite)" />
        </svg>
        <h1 key={text.title} data-split="lines" className="mt-8 font-display text-[2.6rem] leading-none text-(--theme-ink) md:text-[4rem]">
          {text.title}
        </h1>
        <p data-reveal className="mt-5 text-(--theme-soft)">{text.body}</p>
        <TransitionLink to={ROUTES.home} className="roll-host press-feedback cta-arrow mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-grafite px-6 font-medium text-cal">
          <RollLabel>{text.cta}</RollLabel>
          <ArrowIcon className="cta-arrow-icon size-4" />
        </TransitionLink>
      </div>
    </main>
  )
}
