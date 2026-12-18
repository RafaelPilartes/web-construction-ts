import type { ReactNode } from 'react'

interface CornerTabProps {
  children: ReactNode
  position?: 'bottom-right' | 'top-left' | 'bottom-left'
  className?: string
}

/**
 * A small card set into the corner of a bigger one (usually a photo). The tab takes the page colour and two
 * concave fillets join it to the photo's edges, so it looks cut out of the photo rather than laid on top.
 * Styles: .corner-tab in index.css. The parent must be `relative` and clip its corners (rounded + overflow-hidden).
 */
export function CornerTab({ children, position = 'bottom-right', className = '' }: CornerTabProps) {
  return <div className={`corner-tab corner-tab--${position} ${className}`}>{children}</div>
}
