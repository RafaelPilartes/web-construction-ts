import { useEffect } from 'react'

/** Sets the tab title: "<page> · Soleira", or the full title as given when `full` is true. */
export const usePageTitle = (title: string, full = false): void => {
  useEffect(() => {
    document.title = full ? title : `${title} · Soleira`
  }, [title, full])
}
