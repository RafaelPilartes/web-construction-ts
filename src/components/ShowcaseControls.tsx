import { FACADE_COLORS, FACADE_FINISHES } from '../constants/facadeFinishes.constant'
import type { FacadeFinish } from '../types/facadeFinish.type'
import type { SiteCopy } from '../types/siteCopy.interface'
import { SegmentedControl } from './SegmentedControl'

interface ShowcaseControlsProps {
  copy: SiteCopy['showcase']
  facade: FacadeFinish
  night: boolean
  exploded: boolean
  onFacadeChange: (value: FacadeFinish) => void
  onNightChange: (value: boolean) => void
  onExplodedChange: (value: boolean) => void
}

export function ShowcaseControls({ copy, facade, night, exploded, onFacadeChange, onNightChange, onExplodedChange }: ShowcaseControlsProps) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2.5 md:gap-y-4">
      <SegmentedControl
        legend={copy.facadeLabel}
        value={facade}
        options={FACADE_FINISHES.map((finish) => ({ value: finish, label: copy.finishes[finish], swatch: FACADE_COLORS[finish] }))}
        onChange={onFacadeChange}
      />
      <SegmentedControl
        legend={copy.lightLabel}
        value={night ? 'night' : 'day'}
        options={[
          { value: 'day', label: copy.day },
          { value: 'night', label: copy.night },
        ]}
        onChange={(value) => onNightChange(value === 'night')}
      />
      <SegmentedControl
        legend={copy.viewLabel}
        value={exploded ? 'exploded' : 'assembled'}
        options={[
          { value: 'assembled', label: copy.assembled },
          { value: 'exploded', label: copy.exploded },
        ]}
        onChange={(value) => onExplodedChange(value === 'exploded')}
      />
    </div>
  )
}
