import { useId } from 'react'
import { ANGOLA_PATH, ANGOLA_VIEWBOX, projectToMap } from '../../constants/angolaMap.constant'
import { PROVINCES } from '../../content'
import type { ProvinceId } from '../../types/content/province.type'

interface MapPin {
  lon: number
  lat: number
  label: string
}

interface AngolaMapProps {
  title: string
  /** Provinces with work, and how many projects each has. Drawn as laterite dots sized by count. */
  counts?: Partial<Record<ProvinceId, number>>
  selected?: ProvinceId | null
  /** When given, the dots become buttons that filter by province. */
  onSelect?: (province: ProvinceId | null) => void
  /** A single place to mark with a pin (a project, the office). */
  pin?: MapPin
  className?: string
  /** Text for the dot buttons: "Huíla, 2 obras". */
  dotLabel?: (provinceName: string, count: number) => string
}

/**
 * Illustrated map of Angola: the country drawn as a sheet of sand-coloured paper with contour hatching,
 * every provincial capital as a small mark, a compass and a scale bar. Not a GIS map; a drawing.
 */
export function AngolaMap({ title, counts = {}, selected = null, onSelect, pin, className = '', dotLabel }: AngolaMapProps) {
  const id = useId().replace(/:/g, '')
  const { width, height } = ANGOLA_VIEWBOX
  const pinPoint = pin ? projectToMap(pin.lon, pin.lat) : null
  // 100 km is about 0.9° at Angola's latitudes: 36 map units.
  const scaleBar = 36

  return (
    <figure className={className}>
      <svg viewBox={`-64 -20 ${width + 94} ${height + 40}`} role="img" aria-labelledby={`${id}-title`} className="h-auto w-full overflow-visible">
        <title id={`${id}-title`}>{title}</title>
        <defs>
          <pattern id={`${id}-hatch`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
            <path d="M0 0v7" stroke="#b4532a" strokeOpacity="0.16" strokeWidth="1.2" />
          </pattern>
          <filter id={`${id}-shadow`} x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#1f1e1b" floodOpacity="0.16" />
          </filter>
        </defs>

        {/* Ocean side: a few drawn swell lines. */}
        <g stroke="#4a4741" strokeOpacity="0.16" fill="none" strokeWidth="1.2">
          <path d="M-58 300c10-5 20-5 30 0s20 5 30 0" />
          <path d="M-52 326c10-5 20-5 30 0s20 5 30 0" />
          <path d="M-60 470c10-5 20-5 30 0s20 5 30 0" />
        </g>
        <text x="-34" y="420" transform="rotate(-90 -34 420)" className="fill-[#4a4741]/55 font-mono text-[11px] uppercase tracking-[0.3em]">
          Oceano Atlântico
        </text>

        <path d={ANGOLA_PATH} fill="#e3d3bc" filter={`url(#${id}-shadow)`} />
        <path d={ANGOLA_PATH} fill={`url(#${id}-hatch)`} />
        <path d={ANGOLA_PATH} fill="none" stroke="#1f1e1b" strokeOpacity="0.55" strokeWidth="1.4" strokeLinejoin="round" />

        {PROVINCES.map((province) => {
          const { x, y } = projectToMap(province.lon, province.lat)
          const count = counts[province.id] ?? 0
          const isSelected = selected === province.id
          if (count === 0) {
            return <circle key={province.id} cx={x} cy={y} r="2.4" fill="#4a4741" opacity="0.45" />
          }
          const radius = 7 + Math.min(count, 4) * 2
          const dot = (
            <g>
              {isSelected && <circle cx={x} cy={y} r={radius + 7} fill="none" stroke="#edb45e" strokeWidth="3" />}
              <circle cx={x} cy={y} r={radius} fill={isSelected ? '#1f1e1b' : '#b4532a'} />
              <text x={x} y={y + 4} textAnchor="middle" className="fill-[#f3eee6] font-mono text-[11px] font-medium">
                {count}
              </text>
              <text x={x + radius + 6} y={y + 4} className={`font-mono text-[11px] uppercase tracking-[0.08em] ${isSelected ? 'fill-[#1f1e1b]' : 'fill-[#4a4741]'}`}>
                {province.name}
              </text>
            </g>
          )
          if (!onSelect) return <g key={province.id}>{dot}</g>
          return (
            <g
              key={province.id}
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              aria-label={dotLabel ? dotLabel(province.name, count) : province.name}
              className="cursor-pointer outline-none [&:focus-visible>g>circle:nth-of-type(1)]:stroke-[#b4532a] [&:focus-visible>g>circle:nth-of-type(1)]:stroke-[3px]"
              onClick={() => onSelect(isSelected ? null : province.id)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  onSelect(isSelected ? null : province.id)
                }
              }}
            >
              <circle cx={x} cy={y} r={radius + 10} fill="transparent" />
              {dot}
            </g>
          )
        })}

        {pinPoint && pin && (
          <g>
            <circle cx={pinPoint.x} cy={pinPoint.y} r="20" fill="#b4532a" opacity="0.16" />
            <path
              d={`M${pinPoint.x} ${pinPoint.y}c-7-9-11-14-11-19a11 11 0 0 1 22 0c0 5-4 10-11 19Z`}
              fill="#1f1e1b"
            />
            <circle cx={pinPoint.x} cy={pinPoint.y - 19} r="4" fill="#edb45e" />
            <text x={pinPoint.x + 16} y={pinPoint.y - 18} className="fill-[#1f1e1b] font-mono text-[12px] font-medium uppercase tracking-[0.08em]">
              {pin.label}
            </text>
          </g>
        )}

        {/* Compass and scale bar, as on a drawing sheet. */}
        <g transform={`translate(${width - 34} 40)`} stroke="#1f1e1b" strokeOpacity="0.7" fill="none">
          <circle r="16" strokeWidth="1" />
          <path d="M0 -22v44M-22 0h44" strokeWidth="0.8" />
          <path d="M0 -13 5 3H-5Z" fill="#b4532a" stroke="none" />
          <text y="-27" textAnchor="middle" className="fill-[#1f1e1b] stroke-none font-mono text-[10px]">
            N
          </text>
        </g>
        <g transform={`translate(${width - 150} ${height - 10})`}>
          <path d={`M0 0h${scaleBar}`} stroke="#1f1e1b" strokeWidth="3" />
          <path d={`M${scaleBar} 0h${scaleBar}`} stroke="#b4532a" strokeWidth="3" />
          <text y="16" className="fill-[#4a4741] font-mono text-[10px]">
            0
          </text>
          <text x={scaleBar * 2} y="16" textAnchor="middle" className="fill-[#4a4741] font-mono text-[10px]">
            200 km
          </text>
        </g>
      </svg>
    </figure>
  )
}
