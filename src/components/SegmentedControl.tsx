import { useId } from 'react'

interface SegmentedOption<Value extends string> {
  value: Value
  label: string
  swatch?: string
}

interface SegmentedControlProps<Value extends string> {
  legend: string
  value: Value
  options: SegmentedOption<Value>[]
  onChange: (value: Value) => void
}

/** A native radio group styled as a segmented control: keyboard arrows and screen readers work for free. */
export function SegmentedControl<Value extends string>({ legend, value, options, onChange }: SegmentedControlProps<Value>) {
  const name = useId()
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-grafite-soft">{legend}</legend>
      <div className="flex flex-wrap gap-1 rounded-full bg-grafite/[0.06] p-1">
        {options.map((option) => {
          const checked = option.value === value
          return (
            <label
              key={option.value}
              className={`press-feedback relative flex min-h-10 cursor-pointer items-center gap-2 rounded-full px-3.5 text-sm has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-laterite ${
                checked ? 'bg-grafite text-cal' : 'text-grafite hover-fine:bg-grafite/[0.07]'
              }`}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={checked}
                onChange={() => onChange(option.value)}
                className="sr-only"
              />
              {option.swatch && (
                <span aria-hidden="true" className="size-3.5 rounded-full ring-1 ring-inset ring-black/15" style={{ background: option.swatch }} />
              )}
              {option.label}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
