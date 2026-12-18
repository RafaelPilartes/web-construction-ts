import { useEffect, useRef, type ReactNode } from 'react'
import type { SiteCopy } from '../types/siteCopy.interface'
import { useQuoteFormViewModel, type QuoteFormValues } from '../viewmodels/useQuoteFormViewModel'
import { SectionHeading } from './SectionHeading'

const fieldClass =
  'mt-2 block w-full rounded-xl border border-grafite/15 bg-cal px-4 py-3 text-[1rem] text-grafite transition-[border-color,box-shadow] duration-150 ease-[var(--ease-out-quint)] placeholder:text-grafite-soft/60 focus:border-grafite/40 focus:outline-none focus:ring-4 focus:ring-luz/40 aria-[invalid=true]:border-laterite'

interface FieldProps {
  name: keyof QuoteFormValues
  label: string
  optionalLabel?: string
  error?: string
  children: (props: { id: string; describedBy?: string }) => ReactNode
  className?: string
}

function Field({ name, label, optionalLabel, error, children, className }: FieldProps) {
  const id = `quote-${name}`
  const errorId = `${id}-error`
  return (
    <div className={className}>
      <label htmlFor={id} className="text-sm font-medium text-(--theme-ink)">
        {label}
        {optionalLabel && <span className="font-normal text-(--theme-soft)"> ({optionalLabel})</span>}
      </label>
      {children({ id, describedBy: error ? errorId : undefined })}
      {error && (
        <p id={errorId} className="mt-1.5 text-sm font-medium text-(--theme-accent)">
          {error}
        </p>
      )}
    </div>
  )
}

/** Visual-only quote request. Nothing is sent: the page says so before and after "sending". */
export function QuoteSection({ copy }: { copy: SiteCopy['quote'] }) {
  const { values, invalid, sent, update, submit, reset } = useQuoteFormViewModel()
  const sentRef = useRef<HTMLDivElement>(null)
  const errorFor = (field: keyof QuoteFormValues) => (invalid.includes(field) ? copy.required : undefined)

  useEffect(() => {
    if (sent) sentRef.current?.focus()
  }, [sent])

  return (
    <section id="quote" data-theme="laterite" aria-labelledby="quote-title" className="scroll-mt-20 px-5 py-20 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.15fr] md:gap-16">
        <div>
          <SectionHeading id="quote-title" copy={copy} />
          <p data-reveal className="mt-8 flex items-start gap-3 rounded-2xl border border-dashed border-(--theme-line) p-4 text-sm leading-relaxed text-(--theme-soft)">
            <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 rounded-full bg-(--theme-accent)" />
            {copy.demoNotice}
          </p>
        </div>

        <div data-reveal className="rounded-3xl bg-(--theme-panel) p-5 md:p-8">
          {sent ? (
            <div ref={sentRef} tabIndex={-1} role="status" className="flex min-h-[24rem] flex-col justify-center outline-none">
              <p className="font-display text-[1.8rem] leading-tight text-(--theme-ink)">{copy.sentTitle}</p>
              <p className="mt-3 max-w-[26rem] leading-relaxed text-(--theme-soft)">{copy.sentBody}</p>
              <button type="button" onClick={reset} className="press-feedback mt-8 self-start rounded-full border border-(--theme-line) px-5 py-3 text-sm font-medium text-(--theme-ink) hover-fine:bg-white/10">
                {copy.sendAnother}
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={submit} className="grid gap-5 md:grid-cols-2">
              <Field name="name" label={copy.fields.name} error={errorFor('name')}>
                {({ id, describedBy }) => (
                  <input id={id} name="name" autoComplete="name" required aria-invalid={invalid.includes('name')} aria-describedby={describedBy} value={values.name} onChange={(event) => update('name', event.target.value)} className={fieldClass} />
                )}
              </Field>
              <Field name="email" label={copy.fields.email} error={errorFor('email')}>
                {({ id, describedBy }) => (
                  <input id={id} name="email" type="email" autoComplete="email" required aria-invalid={invalid.includes('email')} aria-describedby={describedBy} value={values.email} onChange={(event) => update('email', event.target.value)} className={fieldClass} />
                )}
              </Field>
              <Field name="phone" label={copy.fields.phone} optionalLabel={copy.fields.optional}>
                {({ id }) => (
                  <input id={id} name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={(event) => update('phone', event.target.value)} className={fieldClass} />
                )}
              </Field>
              <Field name="projectType" label={copy.fields.projectType} error={errorFor('projectType')}>
                {({ id, describedBy }) => (
                  <select id={id} name="projectType" required aria-invalid={invalid.includes('projectType')} aria-describedby={describedBy} value={values.projectType} onChange={(event) => update('projectType', event.target.value)} className={`${fieldClass} appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2020%2020'%3E%3Cpath%20d='M6%208l4%204%204-4'%20fill='none'%20stroke='%234a4741'%20stroke-width='1.6'%20stroke-linecap='round'/%3E%3C/svg%3E")] bg-[length:1.1rem] bg-[right_0.9rem_center] bg-no-repeat pr-10`}>
                    <option value="" disabled>
                      —
                    </option>
                    {copy.fields.projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                )}
              </Field>
              <Field name="location" label={copy.fields.location} error={errorFor('location')} className="md:col-span-2">
                {({ id, describedBy }) => (
                  <input id={id} name="location" autoComplete="address-level2" required aria-invalid={invalid.includes('location')} aria-describedby={describedBy} value={values.location} onChange={(event) => update('location', event.target.value)} className={fieldClass} />
                )}
              </Field>
              <Field name="message" label={copy.fields.message} optionalLabel={copy.fields.optional} className="md:col-span-2">
                {({ id }) => (
                  <textarea id={id} name="message" rows={4} placeholder={copy.fields.messagePlaceholder} value={values.message} onChange={(event) => update('message', event.target.value)} className={`${fieldClass} resize-y`} />
                )}
              </Field>
              <div className="flex flex-col gap-3 md:col-span-2 md:flex-row md:items-center md:justify-between">
                <p className="text-sm text-(--theme-soft)">{copy.demoNotice}</p>
                <button type="submit" className="press-feedback cta-arrow group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-(--theme-cta) px-7 font-medium text-(--theme-cta-ink) hover-fine:brightness-110">
                  {copy.submit}
                  <svg viewBox="0 0 20 20" className="cta-arrow-icon size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 10h11M11 6l4 4-4 4" />
                  </svg>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
