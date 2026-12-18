import type { ServiceSlug } from '../../types/content/service.interface'

/**
 * One line drawing per service, on a 48-unit grid, in the same hand as the logo: straight strokes, a laterite
 * accent and a touch of late light. Stroked with currentColor so it follows the section theme.
 */
export function ServiceIcon({ slug, className = 'size-12' }: { slug: ServiceSlug; className?: string }) {
  const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      {slug === 'moradias-e-edificios' && (
        <>
          <path {...stroke} d="M6 40V22l12-8 12 8v18M30 40V10h12v30" />
          <path {...stroke} d="M14 40v-8h8v8M34 16h4M34 22h4M34 28h4" />
          <path fill="var(--color-luz)" d="M14 26h8v3h-8z" opacity="0.9" />
          <path fill="var(--color-laterite)" d="M3 40h42v3H3z" />
        </>
      )}
      {slug === 'estradas-e-pavimentacao' && (
        <>
          <path {...stroke} d="M16 6 6 42M32 6l10 36" />
          <path stroke="var(--color-luz)" strokeWidth="2.4" strokeLinecap="round" d="M24 9v5M24 19v6M24 30v7" />
          <path fill="var(--color-laterite)" d="M3 42h42v3H3z" />
        </>
      )}
      {slug === 'obras-publicas' && (
        <>
          <path {...stroke} d="M6 18 24 8l18 10M9 18h30M11 21v15M19 21v15M29 21v15M37 21v15M7 36h34" />
          <circle cx="24" cy="14" r="1.6" fill="var(--color-luz)" />
          <path fill="var(--color-laterite)" d="M4 40h40v3H4z" />
        </>
      )}
      {slug === 'agua-e-saneamento' && (
        <>
          <path {...stroke} d="M24 4v18M18 10h12M20 22h8v6h-8z" />
          <path {...stroke} d="M24 28v10" strokeDasharray="2 3" />
          <path fill="var(--color-luz)" d="M24 30c3 4 4.5 6.3 4.5 8.3a4.5 4.5 0 0 1-9 0c0-2 1.5-4.3 4.5-8.3Z" />
          <path fill="var(--color-laterite)" d="M4 26h16v2.5H4zM28 26h16v2.5H28z" />
        </>
      )}
      {slug === 'remodelacoes' && (
        <>
          <path {...stroke} d="M8 10h22v8H8zM30 14h6v10H19v6" />
          <path {...stroke} d="M17 30h4v12h-4z" />
          <path fill="var(--color-luz)" d="M10 12h18v4H10z" opacity="0.9" />
          <path fill="var(--color-laterite)" d="M4 44h40v2H4z" />
        </>
      )}
      {slug === 'fiscalizacao' && (
        <>
          <path {...stroke} d="M12 10h24v32H12zM18 7h12v6H18z" />
          <path {...stroke} d="m17 22 3 3 5-6M17 33h14M28 24h3" />
          <path fill="var(--color-laterite)" d="M18 7h12v3H18z" />
          <circle cx="34" cy="36" r="5" fill="var(--color-luz)" opacity="0.9" />
        </>
      )}
    </svg>
  )
}
