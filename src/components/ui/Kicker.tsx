import type { ReactNode } from 'react'

/** Small mono label above a section title. */
export function Kicker({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p data-reveal className={`font-mono text-xs uppercase tracking-[0.14em] text-(--theme-accent) ${className}`}>{children}</p>
}
