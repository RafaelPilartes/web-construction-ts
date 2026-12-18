import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import type { PartnerLogoId } from '../../types/content/people.interface'

/**
 * Logos of the fictional partners, drawn for this project (none is a real brand). Each one is a small mark and
 * a wordmark on a 250 × 64 box, in currentColor, so the wall reads as one set and follows the theme.
 */
const MARKS: Record<PartnerLogoId, { mark: ReactNode; word: string; sub?: string; font?: 'wide' | 'mono' | 'tight' }> = {
  planalto: {
    mark: <path d="M4 50 22 22l10 14 8-10 14 24Z" fill="currentColor" />,
    word: 'PLANALTO',
    sub: 'habitação',
    font: 'wide',
  },
  'baia-azul': {
    mark: (
      <>
        <path d="M6 32a24 24 0 0 1 48 0" fill="none" stroke="currentColor" strokeWidth="4" />
        <path d="M6 40c6-4 12-4 18 0s12 4 18 0 8-3 12-1" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </>
    ),
    word: 'baía azul',
  },
  mulemba: {
    mark: (
      <>
        <circle cx="30" cy="22" r="16" fill="currentColor" />
        <path d="M30 34v20M22 54h16" stroke="currentColor" strokeWidth="4" />
      </>
    ),
    word: 'Mulemba',
    sub: 'imobiliária',
    font: 'tight',
  },
  kanjala: {
    mark: (
      <>
        <path d="M30 8c8 10 8 22 0 32-8-10-8-22 0-32Z" fill="currentColor" />
        <path d="M30 40v14M14 26c8 2 12 8 16 14M46 26c-8 2-12 8-16 14" fill="none" stroke="currentColor" strokeWidth="3" />
      </>
    ),
    word: 'KANJALA',
    sub: 'agro',
    font: 'wide',
  },
  esperanca: {
    mark: (
      <>
        <path d="M8 18 30 8l22 10-22 10Z" fill="currentColor" />
        <path d="M16 24v14c8 6 20 6 28 0V24" fill="none" stroke="currentColor" strokeWidth="4" />
      </>
    ),
    word: 'Esperança',
    sub: 'rede escolar',
  },
  'fontes-claras': {
    mark: (
      <>
        <path d="M30 6c9 13 14 21 14 28a14 14 0 0 1-28 0c0-7 5-15 14-28Z" fill="none" stroke="currentColor" strokeWidth="4" />
        <path d="M24 36a6 6 0 0 0 6 6" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
      </>
    ),
    word: 'Fontes Claras',
    sub: 'fundação',
    font: 'tight',
  },
  'betoes-morro': {
    mark: (
      <>
        <rect x="6" y="10" width="44" height="44" fill="currentColor" />
        <circle cx="20" cy="24" r="3" fill="var(--logo-bg, #f3eee6)" />
        <circle cx="36" cy="38" r="4" fill="var(--logo-bg, #f3eee6)" />
        <circle cx="38" cy="18" r="2" fill="var(--logo-bg, #f3eee6)" />
      </>
    ),
    word: 'BETÕES',
    sub: 'do morro',
    font: 'wide',
  },
  'ferro-malha': {
    mark: <path d="M8 12h40M8 24h40M8 36h40M8 48h40M14 6v48M28 6v48M42 6v48" stroke="currentColor" strokeWidth="3" />,
    word: 'Ferro&Malha',
    font: 'mono',
  },
  'tubagem-atlantico': {
    mark: (
      <>
        <circle cx="30" cy="30" r="22" fill="none" stroke="currentColor" strokeWidth="4" />
        <circle cx="30" cy="30" r="11" fill="none" stroke="currentColor" strokeWidth="4" />
      </>
    ),
    word: 'tubagem',
    sub: 'atlântico',
  },
  'asfaltos-sul': {
    mark: (
      <>
        <path d="M10 54 22 8h16l12 46Z" fill="currentColor" />
        <path d="M30 14v8M30 30v8M30 46v6" stroke="var(--logo-bg, #f3eee6)" strokeWidth="3" />
      </>
    ),
    word: 'ASFALTOS',
    sub: 'do sul',
    font: 'wide',
  },
  'vidros-horizonte': {
    mark: (
      <>
        <rect x="8" y="8" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="4" />
        <path d="M8 34h44M20 52 52 20" stroke="currentColor" strokeWidth="3" />
      </>
    ),
    word: 'horizonte',
    sub: 'vidros',
    font: 'tight',
  },
  furomax: {
    mark: (
      <>
        <path d="M30 6v40M20 6h20" stroke="currentColor" strokeWidth="4" />
        <path d="m22 46 8 10 8-10Z" fill="currentColor" />
      </>
    ),
    word: 'FUROMAX',
    font: 'mono',
  },
  'linha-dupla': {
    mark: <path d="M8 46 30 10l22 36M18 46l12-20 12 20" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />,
    word: 'linha dupla',
    sub: 'arquitetura',
  },
  'terra-firme': {
    mark: (
      <>
        <rect x="6" y="10" width="44" height="12" fill="currentColor" />
        <rect x="6" y="26" width="44" height="10" fill="currentColor" opacity="0.65" />
        <rect x="6" y="40" width="44" height="12" fill="currentColor" opacity="0.35" />
      </>
    ),
    word: 'TERRA FIRME',
    sub: 'lab. geotécnico',
    font: 'mono',
  },
}

const FONTS = {
  wide: { fontFamily: 'var(--font-sans)', fontStretch: '125%', fontWeight: 760, letterSpacing: '0.04em' },
  tight: { fontFamily: 'var(--font-sans)', fontStretch: '75%', fontWeight: 650, letterSpacing: '-0.01em' },
  mono: { fontFamily: 'var(--font-mono)', fontWeight: 500, letterSpacing: '0.02em' },
  default: { fontFamily: 'var(--font-sans)', fontWeight: 600, letterSpacing: '-0.02em' },
} as const

export function PartnerLogo({ id, label, className = '' }: { id: PartnerLogoId; label: string; className?: string }) {
  const logo = MARKS[id]
  const font = FONTS[logo.font ?? 'default']
  const content = useRef<SVGGElement>(null)
  // The box is trimmed to the drawing once the fonts are in, so short wordmarks are not shrunk by empty space.
  const [viewBox, setViewBox] = useState('0 0 250 64')
  useLayoutEffect(() => {
    let cancelled = false
    const fit = () => {
      const box = content.current?.getBBox()
      if (!cancelled && box && box.width > 0) setViewBox(`${box.x - 2} 0 ${box.width + 4} 64`)
    }
    fit()
    void document.fonts?.ready.then(fit)
    return () => {
      cancelled = true
    }
  }, [id])
  return (
    <svg viewBox={viewBox} role="img" aria-label={label} className={className}>
      <g ref={content}>
      <g>{logo.mark}</g>
      <text x="66" y={logo.sub ? 32 : 40} fill="currentColor" style={{ ...font, fontSize: logo.font === 'wide' ? 19 : logo.word.length > 10 ? 20 : 24 }}>
        {logo.word}
      </text>
      {logo.sub && (
        <text x="67" y="52" fill="currentColor" opacity="0.7" style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase' }}>
          {logo.sub}
        </text>
      )}
      </g>
    </svg>
  )
}
