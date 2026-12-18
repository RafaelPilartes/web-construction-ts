interface BrandLogoProps {
  className?: string
  showWordmark?: boolean
}

/**
 * Soleira symbol: a doorway (jambs and lintel) standing on its threshold stone,
 * with a wedge of late-afternoon light falling through the opening.
 */
export function BrandSymbol({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M12 38V6h24v32h-6V12H18v26z" />
      <path fill="var(--color-luz)" d="M18 27l12-7v18H18z" />
      <rect x="6" y="40" width="36" height="4" fill="var(--color-laterite)" />
    </svg>
  )
}

export function BrandLogo({ className, showWordmark = true }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ''}`}>
      <BrandSymbol className="size-8 shrink-0" />
      {showWordmark && (
        <span className="font-display text-[1.35rem] leading-none tracking-[-0.03em] [font-stretch:125%]">soleira</span>
      )}
    </span>
  )
}
