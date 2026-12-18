import { useEffect, useRef } from 'react'
import { useLocalized } from '../../hooks/useLocalized'
import type { Photo as PhotoData } from '../../types/content/photo.interface'
import { ChevronIcon, CloseIcon } from '../icons'
import { Photo } from './Photo'

interface LightboxProps {
  photos: PhotoData[]
  index: number | null
  onChange: (index: number | null) => void
  labels: { close: string; previous: string; next: string }
}

/** Full-screen photo viewer on a native <dialog> (focus trap and Escape for free). Arrow keys move between photos. */
export function Lightbox({ photos, index, onChange, labels }: LightboxProps) {
  const t = useLocalized()
  const dialog = useRef<HTMLDialogElement>(null)
  const open = index !== null

  useEffect(() => {
    const element = dialog.current
    if (!element) return
    if (open && !element.open) element.showModal()
    if (!open && element.open) element.close()
  }, [open])

  const step = (delta: number) => {
    if (index === null) return
    onChange((index + delta + photos.length) % photos.length)
  }

  const current = index !== null ? photos[index] : null
  return (
    <dialog
      ref={dialog}
      onClose={() => onChange(null)}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') step(1)
        if (event.key === 'ArrowLeft') step(-1)
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onChange(null)
      }}
      className="lightbox m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-[#141412]/92"
    >
      {current && (
        <div className="grid h-full grid-rows-[auto_1fr_auto] gap-4 p-4 text-cal md:p-8">
          <div className="flex items-center justify-between">
            <p className="font-mono text-xs tabular-nums text-cal/70">
              {String((index ?? 0) + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
            </p>
            <button type="button" onClick={() => onChange(null)} aria-label={labels.close} className="press-feedback grid size-11 place-items-center rounded-full border border-cal/25 hover-fine:bg-cal/10">
              <CloseIcon />
            </button>
          </div>
          <div className="relative grid min-h-0 place-items-center" onClick={(event) => event.target === event.currentTarget && onChange(null)}>
            <Photo key={current.file} photo={current} sizes="100vw" priority className="max-h-full w-auto max-w-full rounded-xl object-contain" />
          </div>
          <div className="flex items-center justify-between gap-4">
            <p className="max-w-2xl text-sm text-cal/75">{t(current.alt)}</p>
            {photos.length > 1 && (
              <div className="flex shrink-0 gap-2">
                <button type="button" onClick={() => step(-1)} aria-label={labels.previous} className="press-feedback grid size-11 place-items-center rounded-full border border-cal/25 hover-fine:bg-cal/10">
                  <ChevronIcon direction="left" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label={labels.next} className="press-feedback grid size-11 place-items-center rounded-full border border-cal/25 hover-fine:bg-cal/10">
                  <ChevronIcon />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}
