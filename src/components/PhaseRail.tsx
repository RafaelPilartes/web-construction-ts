import type { PhaseViewModel } from '../types/phaseViewModel.interface'

interface PhaseRailProps {
  label: string
  phases: PhaseViewModel[]
  activeIndex: number
  onSelect: (index: number) => void
  visible: boolean
}

const pad = (value: number) => String(value).padStart(2, '0')

/** Desktop-only index of the six stops, on the right edge. */
export function PhaseRail({ label, phases, activeIndex, onSelect, visible }: PhaseRailProps) {
  return (
    <nav
      aria-label={label}
      aria-hidden={visible ? undefined : true}
      inert={!visible}
      className={`fixed right-8 top-1/2 z-20 hidden -translate-y-1/2 transition-opacity duration-200 md:block ${visible ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
    >
      <ol className="flex flex-col items-end gap-1">
        {phases.map((phase) => {
          const active = phase.index === activeIndex
          return (
            <li key={phase.id}>
              <button
                type="button"
                onClick={() => onSelect(phase.index)}
                aria-current={active ? 'step' : undefined}
                className="group flex min-h-9 items-center gap-3 py-1 font-mono text-xs"
              >
                <span
                  className={`transition-[opacity,transform] duration-300 ease-[var(--ease-out-quint)] ${
                    active ? 'translate-x-0 rounded-full bg-cal/80 px-2 py-0.5 text-grafite opacity-100 backdrop-blur-sm' : 'translate-x-1 text-grafite-soft opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                  }`}
                >
                  {phase.copy.kicker}
                </span>
                <span className={`tabular-nums ${active ? 'text-laterite' : 'text-grafite-soft'}`}>{pad(phase.number)}</span>
                <span
                  aria-hidden="true"
                  className={`h-px origin-right bg-current transition-[width,color] duration-300 ease-[var(--ease-out-quint)] ${
                    active ? 'w-8 text-laterite' : 'w-4 text-grafite/30'
                  }`}
                />
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
