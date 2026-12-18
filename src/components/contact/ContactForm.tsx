import { useEffect, useRef, type ReactNode } from 'react'
import { RollLabel } from '../ui/RollLabel'
import { PROVINCES, SERVICES, provinceById, serviceBySlug } from '../../content'
import { useLocale } from '../../hooks/useLocale'
import { useLocalized } from '../../hooks/useLocalized'
import { FIELD_ORDER, MESSAGE_MIN_LENGTH, useContactFormViewModel, type ContactErrorCode, type ContactField } from '../../viewmodels/useContactFormViewModel'
import { ArrowIcon, CheckIcon, CloseIcon, FileIcon } from '../icons'
import { ServiceIcon } from '../ui/ServiceIcon'

const inputClass =
  'mt-2 block w-full rounded-xl border border-grafite/20 bg-cal px-4 py-3 text-[1rem] text-grafite transition-[border-color,box-shadow] duration-150 ease-[var(--ease-out-quint)] placeholder:text-grafite-soft/70 hover-fine:border-grafite/35 focus:border-grafite/50 focus:outline-none focus:ring-4 focus:ring-luz/40 aria-[invalid=true]:border-laterite aria-[invalid=true]:bg-[#fbf3ee]'
const selectArrow = `appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2020%2020'%3E%3Cpath%20d='M6%208l4%204%204-4'%20fill='none'%20stroke='%234a4741'%20stroke-width='1.6'%20stroke-linecap='round'/%3E%3C/svg%3E")] bg-[length:1.1rem] bg-[right_0.9rem_center] bg-no-repeat pr-10`

function ErrorText({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) {
  return (
    <p id={id} className={`mt-2 flex items-start gap-1.5 text-sm font-medium text-laterite-deep ${className}`}>
      <span aria-hidden="true" className="mt-[0.4rem] size-1.5 shrink-0 rounded-full bg-laterite" />
      {children}
    </p>
  )
}

interface FieldProps {
  id: string
  label: string
  required?: boolean
  optionalLabel: string
  error?: string
  hint?: ReactNode
  className?: string
  children: ReactNode
}

/** Label always visible above the control, then the control, then the hint or the error. */
function Field({ id, label, required = false, optionalLabel, error, hint, className = '', children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-[0.95rem] font-medium text-grafite">
        {label}
        {required ? (
          <span aria-hidden="true" className="text-laterite">
            {' '}*
          </span>
        ) : (
          <span className="font-normal text-grafite-soft"> ({optionalLabel})</span>
        )}
      </label>
      {children}
      {error ? (
        <ErrorText id={`${id}-error`}>{error}</ErrorText>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-2 text-sm text-grafite-soft">
            {hint}
          </p>
        )
      )}
    </div>
  )
}

const IDS: Record<ContactField, string> = {
  name: 'form-name',
  email: 'form-email',
  phone: 'form-phone',
  service: 'form-service',
  budget: 'form-budget',
  province: 'form-province',
  place: 'form-place',
  message: 'form-message',
  plan: 'form-plan',
  consent: 'form-consent',
}

/** The quote request form of the contacts page. Visual only: see useContactFormViewModel. */
export function ContactForm({ initialService }: { initialService: string | null }) {
  const { copy } = useLocale()
  const t = useLocalized()
  const form = copy.pages.form
  const fields = form.fields
  const { values, plan, errors, status, update, touch, choosePlan, submit, reset } = useContactFormViewModel(initialService)
  const sentRef = useRef<HTMLDivElement>(null)
  const fileInput = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (status === 'sent') sentRef.current?.focus()
  }, [status])

  const message = (code?: ContactErrorCode) => {
    if (!code) return undefined
    if (code === 'message') return form.errors.message(MESSAGE_MIN_LENGTH)
    return form.errors[code]
  }
  const describedBy = (field: ContactField, hasHint = false) => (errors[field] ? `${IDS[field]}-error` : hasHint ? `${IDS[field]}-hint` : undefined)
  const errorList = FIELD_ORDER.filter((field) => errors[field])

  if (status === 'sent') {
    const service = serviceBySlug(values.service)
    const province = provinceById(values.province)
    const summary = [
      [fields.name.label, values.name],
      [fields.email.label, values.email],
      [fields.phone.label, values.phone],
      [fields.service.label, service ? t(service.title) : ''],
      [fields.budget.label, values.budget],
      [fields.province.label, province?.name ?? ''],
      [fields.place.label, values.place],
      [fields.plan.label, plan?.name ?? ''],
    ].filter(([, value]) => value)
    return (
      <div ref={sentRef} tabIndex={-1} role="status" className="outline-none">
        <svg viewBox="0 0 64 64" className="success-mark size-16 text-laterite" aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="none" stroke="currentColor" strokeWidth="3" pathLength={1} />
          <path d="m19 33 9 9 18-20" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" pathLength={1} />
        </svg>
        <h3 className="mt-6 font-display text-[2rem] leading-tight text-grafite">{form.success.title}</h3>
        <p className="mt-3 max-w-[32rem] leading-relaxed text-grafite-soft">{form.success.body}</p>
        <div className="mt-8 rounded-2xl border border-dashed border-grafite/25 p-5">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-laterite">{form.success.summary}</p>
          <dl className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[10rem_1fr]">
            {summary.map(([label, value]) => (
              <div key={label} className="contents">
                <dt className="text-grafite-soft">{label}</dt>
                <dd className="break-words text-grafite">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <button type="button" onClick={reset} className="press-feedback mt-8 inline-flex min-h-12 items-center rounded-full border border-grafite/25 px-6 font-medium text-grafite hover-fine:bg-grafite/5">
          {form.success.again}
        </button>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={submit} aria-describedby="form-demo">
      {errorList.length > 0 && (
        <div id="form-errors" tabIndex={-1} role="alert" className="mb-8 rounded-2xl border-2 border-laterite/60 bg-[#fbf3ee] p-5 outline-none">
          <p className="font-medium text-laterite-deep">{form.errors.summary(errorList.length)}</p>
          <ul className="mt-2 grid gap-1 text-sm">
            {errorList.map((field) => (
              <li key={field}>
                <a href={`#${IDS[field]}`} className="text-grafite underline decoration-laterite/50 underline-offset-2 hover-fine:decoration-laterite">
                  {message(errors[field])}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-x-5 gap-y-6 md:grid-cols-2">
        <Field id={IDS.name} label={fields.name.label} required optionalLabel={form.optional} error={message(errors.name)}>
          <input id={IDS.name} name="name" autoComplete="name" placeholder={fields.name.placeholder} aria-required="true" aria-invalid={Boolean(errors.name)} aria-describedby={describedBy('name')} value={values.name} onChange={(event) => update('name', event.target.value)} onBlur={() => touch('name')} className={inputClass} />
        </Field>
        <Field id={IDS.email} label={fields.email.label} required optionalLabel={form.optional} error={message(errors.email)}>
          <input id={IDS.email} name="email" type="email" inputMode="email" autoComplete="email" placeholder={fields.email.placeholder} aria-required="true" aria-invalid={Boolean(errors.email)} aria-describedby={describedBy('email')} value={values.email} onChange={(event) => update('email', event.target.value)} onBlur={() => touch('email')} className={inputClass} />
        </Field>
        <Field id={IDS.phone} label={fields.phone.label} optionalLabel={form.optional} error={message(errors.phone)}>
          <input id={IDS.phone} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder={fields.phone.placeholder} aria-invalid={Boolean(errors.phone)} aria-describedby={describedBy('phone')} value={values.phone} onChange={(event) => update('phone', event.target.value)} onBlur={() => touch('phone')} className={inputClass} />
        </Field>
        <Field id={IDS.budget} label={fields.budget.label} optionalLabel={form.optional}>
          <select id={IDS.budget} name="budget" value={values.budget} onChange={(event) => update('budget', event.target.value)} className={`${inputClass} ${selectArrow} ${values.budget ? '' : 'text-grafite-soft'}`}>
            <option value="">{fields.budget.placeholder}</option>
            {fields.budget.options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>

        <fieldset className="md:col-span-2" aria-describedby={describedBy('service')}>
          <legend className="text-[0.95rem] font-medium text-grafite">
            {fields.service.label}
            <span aria-hidden="true" className="text-laterite">
              {' '}*
            </span>
          </legend>
          <div className="mt-2 grid grid-cols-2 gap-2.5 md:grid-cols-3">
            {SERVICES.map((service, index) => {
              const checked = values.service === service.slug
              return (
                <label
                  key={service.slug}
                  className={`press-feedback relative flex min-h-16 cursor-pointer items-center gap-3 rounded-xl border px-3 py-2.5 text-[0.92rem] leading-snug has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-luz/50 ${
                    checked ? 'border-grafite bg-grafite text-cal' : `bg-cal text-grafite hover-fine:border-grafite/40 ${errors.service ? 'border-laterite' : 'border-grafite/20'}`
                  }`}
                >
                  <input
                    id={index === 0 ? IDS.service : undefined}
                    type="radio"
                    name="service"
                    value={service.slug}
                    checked={checked}
                    aria-invalid={Boolean(errors.service)}
                    onChange={() => update('service', service.slug)}
                    onBlur={() => touch('service')}
                    className="sr-only"
                  />
                  <ServiceIcon slug={service.slug} className="size-8 shrink-0" />
                  {t(service.title)}
                  {checked && (
                    <span aria-hidden="true" className="absolute right-2 top-2 grid size-5 place-items-center rounded-full bg-laterite text-cal">
                      <CheckIcon className="size-3" />
                    </span>
                  )}
                </label>
              )
            })}
          </div>
          {errors.service && <ErrorText id={`${IDS.service}-error`}>{message(errors.service)}</ErrorText>}
        </fieldset>

        <Field id={IDS.province} label={fields.province.label} required optionalLabel={form.optional} error={message(errors.province)}>
          <select id={IDS.province} name="province" aria-required="true" aria-invalid={Boolean(errors.province)} aria-describedby={describedBy('province')} value={values.province} onChange={(event) => update('province', event.target.value)} onBlur={() => touch('province')} className={`${inputClass} ${selectArrow} ${values.province ? '' : 'text-grafite-soft'}`}>
            <option value="">{fields.province.placeholder}</option>
            {PROVINCES.map((province) => (
              <option key={province.id} value={province.id}>
                {province.name}
              </option>
            ))}
          </select>
        </Field>
        <Field id={IDS.place} label={fields.place.label} optionalLabel={form.optional}>
          <input id={IDS.place} name="place" autoComplete="address-level2" placeholder={fields.place.placeholder} value={values.place} onChange={(event) => update('place', event.target.value)} className={inputClass} />
        </Field>

        <Field
          id={IDS.message}
          label={fields.message.label}
          required
          optionalLabel={form.optional}
          error={message(errors.message)}
          hint={fields.message.hint(values.message.trim().length, MESSAGE_MIN_LENGTH)}
          className="md:col-span-2"
        >
          <textarea id={IDS.message} name="message" rows={5} placeholder={fields.message.placeholder} aria-required="true" aria-invalid={Boolean(errors.message)} aria-describedby={describedBy('message', true)} value={values.message} onChange={(event) => update('message', event.target.value)} onBlur={() => touch('message')} className={`${inputClass} resize-y`} />
        </Field>

        <Field id={IDS.plan} label={fields.plan.label} optionalLabel={form.optional} error={message(errors.plan)} hint={fields.plan.hint} className="md:col-span-2">
          <div className={`relative mt-2 flex flex-wrap items-center gap-4 rounded-xl border-2 border-dashed p-4 has-[.file-cover:focus-visible]:ring-4 has-[.file-cover:focus-visible]:ring-luz/50 hover-fine:border-grafite/40 ${errors.plan ? 'border-laterite' : 'border-grafite/20'}`}>
            <span className="grid size-12 place-items-center rounded-xl bg-areia/70 text-grafite">
              <FileIcon />
            </span>
            {plan ? (
              <>
                <p className="min-w-0 flex-1 truncate text-sm text-grafite" aria-live="polite">
                  {fields.plan.chosen(plan.name)} · {(plan.size / 1024 / 1024).toFixed(1)} MB
                </p>
                <button
                  type="button"
                  onClick={() => {
                    choosePlan(null)
                    if (fileInput.current) fileInput.current.value = ''
                  }}
                  className="press-feedback inline-flex min-h-10 items-center gap-1.5 rounded-full border border-grafite/20 px-3.5 text-sm text-grafite"
                >
                  <CloseIcon className="size-4" />
                  {fields.plan.remove}
                </button>
              </>
            ) : (
              <span className="press-feedback pointer-events-none inline-flex min-h-10 items-center rounded-full bg-grafite px-4 text-sm font-medium text-cal" aria-hidden="true">
                {fields.plan.button}
              </span>
            )}
            {/* The real input covers the box when empty, so a click or tap anywhere opens the file picker. */}
            <input
              ref={fileInput}
              id={IDS.plan}
              name="plan"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
              aria-invalid={Boolean(errors.plan)}
              aria-describedby={describedBy('plan', true)}
              onChange={(event) => choosePlan(event.target.files?.[0] ?? null)}
              className={plan ? 'sr-only' : 'file-cover'}
            />
          </div>
        </Field>

        <div className="md:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 text-[0.95rem] text-grafite">
            <input
              id={IDS.consent}
              type="checkbox"
              checked={values.consent}
              aria-required="true"
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={describedBy('consent')}
              onChange={(event) => {
                update('consent', event.target.checked)
                touch('consent')
              }}
              className="mt-0.5 size-5 shrink-0 cursor-pointer accent-laterite"
            />
            <span>
              {fields.consent.label}
              <span aria-hidden="true" className="text-laterite">
                {' '}*
              </span>
            </span>
          </label>
          {errors.consent && (
            <ErrorText id={`${IDS.consent}-error`} className="pl-8">
              {message(errors.consent)}
            </ErrorText>
          )}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 border-t border-grafite/12 pt-6 md:flex-row md:items-center md:justify-between">
        <p id="form-demo" className="flex items-center gap-2 text-sm text-grafite-soft">
          <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-laterite" />
          {form.demoNotice}
        </p>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="roll-host press-feedback cta-arrow inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-laterite px-7 font-medium text-cal hover-fine:bg-laterite-deep disabled:opacity-70"
        >
          {status === 'sending' ? form.sending : <RollLabel>{form.submit}</RollLabel>}
          {status === 'sending' ? <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-cal/40 border-t-cal" /> : <ArrowIcon className="cta-arrow-icon size-4" />}
        </button>
      </div>
    </form>
  )
}
