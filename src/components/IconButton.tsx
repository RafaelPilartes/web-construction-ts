import type { ReactNode } from 'react'

interface IconButtonProps {
  label: string
  onClick: () => void
  children: ReactNode
}

export function IconButton({ label, onClick, children }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="press-feedback grid size-11 place-items-center rounded-full bg-cal/90 text-grafite shadow-[0_1px_0_rgba(31,30,27,0.06),0_8px_20px_-10px_rgba(31,30,27,0.4)] backdrop-blur-sm hover-fine:bg-cal"
    >
      <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
        {children}
      </svg>
    </button>
  )
}
