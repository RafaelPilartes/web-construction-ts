import type { CSSProperties } from 'react'

/** Inline style that delays a [data-reveal] entrance (see index.css). */
export const revealDelay = (milliseconds: number): CSSProperties => ({ '--reveal-delay': `${milliseconds}ms` }) as CSSProperties
