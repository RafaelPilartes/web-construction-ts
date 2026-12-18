import { createContext, useContext } from 'react'

export interface PageTransitionValue {
  /** Goes to a path inside the site, behind the curtain. Same-page hashes just scroll. */
  go: (to: string) => void
}

export const PageTransitionContext = createContext<PageTransitionValue | null>(null)

export const usePageTransition = (): PageTransitionValue => {
  const value = useContext(PageTransitionContext)
  if (!value) throw new Error('usePageTransition must be used inside <PageTransitionProvider>')
  return value
}
