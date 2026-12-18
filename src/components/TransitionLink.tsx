import { forwardRef, type AnchorHTMLAttributes, type MouseEvent } from 'react'
import { usePageTransition } from '../hooks/pageTransitionContext'

interface TransitionLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string
}

/**
 * Internal link that changes page behind the transition curtain. Modified clicks (new tab, etc.) keep the
 * browser's default, so the href is always a real URL.
 */
export const TransitionLink = forwardRef<HTMLAnchorElement, TransitionLinkProps>(function TransitionLink({ to, onClick, ...props }, ref) {
  const { go } = usePageTransition()
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    go(to)
  }
  return <a ref={ref} href={to} onClick={handleClick} {...props} />
})
