import { useState } from 'react'
import { useLocale } from '../../hooks/useLocale'
import { revealDelay } from '../../services/revealStyle'
import { SectionHeading } from '../SectionHeading'

type DecisionId = 'soil' | 'sun' | 'water' | 'level' | 'materials'

const LABELS = {
  pt: { east: 'E', west: 'O', fill: 'aterro', laterite: 'laterite', clay: 'argila', rock: 'rocha', drain: 'drenagem' },
  en: { east: 'E', west: 'W', fill: 'fill', laterite: 'laterite', clay: 'clay', rock: 'rock', drain: 'soakaway' },
} as const

const MATERIALS = [
  { id: 'cal', label: { pt: 'Cal', en: 'Lime' } },
  { id: 'laterite', label: { pt: 'Laterite', en: 'Laterite' } },
  { id: 'madeira', label: { pt: 'Madeira', en: 'Timber' } },
  { id: 'betao', label: { pt: 'Betão', en: 'Concrete' } },
] as const

/**
 * A cross-section of a plot: sky and sun path above, the house on its slab, the soil layers below. Each decision
 * brings its own layer forward and animates it (the probe drills down, the sun swings to the afternoon, the rain
 * runs off, the slab lifts, the material samples come out). The rest of the drawing dims. Pure SVG + CSS; the
 * motion lives in .decision-art in index.css and is off with reduced motion.
 */
function CrossSection({ active, note, labels }: { active: DecisionId; note: string; labels: (typeof LABELS)[keyof typeof LABELS] }) {
  const layer = (id: DecisionId) => ({ 'data-layer': id, 'data-on': active === id ? '' : undefined })
  return (
    <svg viewBox="0 0 600 420" className="decision-art h-auto w-full" role="img" aria-label={note}>
      <defs>
        <pattern id="laterite-dots" width="10" height="10" patternUnits="userSpaceOnUse">
          <rect width="10" height="10" fill="#c4683c" />
          <circle cx="3" cy="3" r="1.3" fill="#8f3f1f" opacity="0.6" />
        </pattern>
        <pattern id="clay-lines" width="12" height="8" patternUnits="userSpaceOnUse">
          <rect width="12" height="8" fill="#8a6a4f" />
          <path d="M0 4h12" stroke="#6f533c" strokeWidth="1" />
        </pattern>
        <pattern id="rock-blocks" width="28" height="16" patternUnits="userSpaceOnUse">
          <rect width="28" height="16" fill="#8e8a82" />
          <path d="M0 0h28M0 8h28M14 0v8M0 8v8M28 8v8" stroke="#6f6c66" strokeWidth="1" />
        </pattern>
      </defs>

      {/* Sky and the sun's path. */}
      <rect width="600" height="236" fill="#f1e6d8" />
      <g {...layer('sun')}>
        <path d="M40 210a260 200 0 0 1 520 0" fill="none" stroke="#b4532a" strokeWidth="1.4" strokeDasharray="4 6" />
        <text x="40" y="228" className="fill-[#4a4741] font-mono text-[11px]">{labels.east}</text>
        <text x="552" y="228" className="fill-[#4a4741] font-mono text-[11px]">{labels.west}</text>
        <g className="decision-sun">
          <circle cx="470" cy="62" r="22" fill="#edb45e" />
          <path d="M448 84 386 150M456 90 400 160M440 76 372 140" stroke="#edb45e" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        </g>
      </g>

      {/* Rain and run-off. */}
      <g {...layer('water')}>
        <g className="decision-rain" stroke="#4a6f8f" strokeWidth="2" strokeLinecap="round">
          <path d="M120 40l-8 18M170 30l-8 18M220 46l-8 18M330 26l-8 18M390 42l-8 18M450 32l-8 18M500 50l-8 18" />
        </g>
        <path className="decision-flow" d="M380 232 Q440 238 520 250" fill="none" stroke="#4a6f8f" strokeWidth="3" strokeLinecap="round" strokeDasharray="10 10" />
        <path d="M516 244l10 7-12 3" fill="none" stroke="#4a6f8f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M528 252h40v26h-40z" fill="#cfc4b4" stroke="#4a4741" strokeWidth="1.2" />
        <text x="548" y="294" textAnchor="middle" className="fill-[#4a4741] font-mono text-[10px]">
          {labels.drain}
        </text>
      </g>

      {/* Ground: fill on top, then laterite, clay and rock. The surface falls gently away from the house. */}
      <path d="M0 236 L380 232 Q460 240 600 252 V420 H0Z" fill="#d9c7ad" />
      <path d="M0 270 L600 280 V420 H0Z" fill="url(#laterite-dots)" />
      <path d="M0 330 L600 336 V420 H0Z" fill="url(#clay-lines)" />
      <path d="M0 384 L600 388 V420 H0Z" fill="url(#rock-blocks)" />
      <g {...layer('soil')} className="decision-soil-labels font-mono text-[11px]">
        <text x="16" y="258" className="fill-[#1f1e1b]">{labels.fill}</text>
        <text x="16" y="306" className="fill-[#fbf6ef]">{labels.laterite}</text>
        <text x="16" y="362" className="fill-[#fbf6ef]">{labels.clay}</text>
        <text x="16" y="408" className="fill-[#fbf6ef]">{labels.rock}</text>
      </g>

      {/* The probe goes down through the layers, ticking the depth. */}
      <g {...layer('soil')}>
        <g className="decision-probe">
          <path d="M440 200v190" stroke="#1f1e1b" strokeWidth="4" />
          <path d="M432 390l8 14 8-14Z" fill="#1f1e1b" />
          <path d="M426 196h28v-20h-28z" fill="#b4532a" />
        </g>
        <g className="fill-[#1f1e1b] font-mono text-[10px]">
          <path d="M462 236h10M462 284h10M462 334h10M462 386h10" stroke="#1f1e1b" strokeWidth="1.2" />
          <text x="476" y="240">0 m</text>
          <text x="476" y="288">2 m</text>
          <text x="476" y="338">4 m</text>
          <text x="476" y="390">6 m</text>
        </g>
      </g>

      {/* Footings under the house. */}
      <path d="M150 232v34h24v-34M330 232v34h24v-34" fill="#a8a399" stroke="#6f6c66" strokeWidth="1" />

      {/* The house, on its slab, which lifts for the "level" decision. */}
      <g className="decision-house">
        <rect x="132" y="216" width="240" height="16" fill="#a8a399" stroke="#6f6c66" strokeWidth="1" />
        <path d="M146 216V128h212v88" fill="#f3eee6" stroke="#1f1e1b" strokeWidth="2" />
        <path d="M136 128h232v-12H136z" fill="#e3d3bc" stroke="#1f1e1b" strokeWidth="2" />
        <path d="M176 216v-56h40v56" fill="#262522" />
        <path d="M244 150h84v40h-84z" fill="#cdd9df" stroke="#1f1e1b" strokeWidth="1.5" />
        <path d="M170 214h52" stroke="#b4532a" strokeWidth="4" />
        {/* Timber screen on the west side, against the afternoon sun. */}
        <g {...layer('sun')}>
          <path d="M362 132v84M368 132v84M374 132v84" stroke="#9b6c44" strokeWidth="3" />
        </g>
        {/* Material samples on the walls. */}
        <g {...layer('materials')} className="decision-swatches">
          {MATERIALS.map((material, index) => (
            <g key={material.id} transform={`translate(${164 + index * 46} 82)`}>
              <rect width="38" height="38" rx="6" className={`decision-swatch decision-swatch--${material.id}`} stroke="#1f1e1b" strokeWidth="1.2" />
            </g>
          ))}
        </g>
      </g>
      <g {...layer('level')}>
        <path d="M118 232v-16M112 232h12M112 216h12" stroke="#b4532a" strokeWidth="2" />
        <text x="104" y="228" textAnchor="end" className="fill-[#b4532a] font-mono text-[12px] font-medium">
          +45
        </text>
      </g>
    </svg>
  )
}

export function DecisionsSection() {
  const { copy, locale } = useLocale()
  const text = copy.pages.home.decisions
  const [active, setActive] = useState<DecisionId>('soil')
  const activeItem = text.items.find((item) => item.id === active) ?? text.items[0]

  return (
    <section data-theme="areia" aria-labelledby="decisions-title" className="px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="decisions-title" copy={text} layout="split" />
        <div className="mt-12 grid gap-8 md:mt-16 lg:grid-cols-[0.9fr_1.3fr] lg:gap-14">
          <div role="tablist" aria-label={text.kicker} aria-orientation="vertical" className="grid content-start gap-2 max-lg:order-2">
            {text.items.map((item, index) => {
              const selected = item.id === active
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`decision-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls="decision-panel"
                  tabIndex={selected ? 0 : -1}
                  data-reveal
                  style={revealDelay(index * 60)}
                  onClick={() => setActive(item.id)}
                  onKeyDown={(event) => {
                    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
                    event.preventDefault()
                    const next = text.items[(index + (event.key === 'ArrowDown' ? 1 : text.items.length - 1)) % text.items.length]
                    setActive(next.id)
                    document.getElementById(`decision-tab-${next.id}`)?.focus()
                  }}
                  className={`press-feedback group grid grid-cols-[2.25rem_1fr] items-start gap-x-3 rounded-2xl p-4 text-left ${selected ? 'bg-grafite text-cal' : 'text-(--theme-ink) hover-fine:bg-(--theme-panel)'}`}
                >
                  <span className={`font-mono text-xs tabular-nums ${selected ? 'text-luz' : 'text-(--theme-accent)'}`}>{String(index + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="block font-display text-[1.2rem] leading-tight">{item.title}</span>
                    <span className={`decision-body grid text-pretty text-[0.95rem] leading-relaxed ${selected ? 'decision-body--open text-cal/80' : 'text-(--theme-soft)'}`}>
                      <span className="overflow-hidden">
                        <span className="block pt-2">{item.body}</span>
                      </span>
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
          <div id="decision-panel" role="tabpanel" aria-labelledby={`decision-tab-${active}`} data-reveal className="relative self-start overflow-hidden rounded-[2rem] border border-(--theme-line)">
            <CrossSection active={active} labels={LABELS[locale]} note={`${activeItem.title}: ${activeItem.body}`} />
            <span className="absolute left-4 top-4 rounded-full bg-grafite px-3 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-cal">{activeItem.note}</span>
            {active === 'materials' && (
              <ul aria-label={text.materialsLabel} className="absolute bottom-4 right-4 flex gap-2">
                {MATERIALS.map((material) => (
                  <li key={material.id} className="rounded-full bg-cal/90 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-grafite">
                    {material.label[locale]}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
