import { useCallback, useMemo, useState, type FormEvent } from 'react'
import { PROVINCES, SERVICE_SLUGS } from '../content'
import type { ServiceSlug } from '../types/content/service.interface'

export interface ContactFormValues {
  name: string
  email: string
  phone: string
  service: ServiceSlug | ''
  budget: string
  province: string
  place: string
  message: string
  consent: boolean
}

export type ContactField = keyof ContactFormValues | 'plan'

export type ContactErrorCode = 'name' | 'email' | 'emailFormat' | 'phone' | 'service' | 'province' | 'message' | 'plan' | 'consent'

export const MESSAGE_MIN_LENGTH = 20
const MAX_PLAN_BYTES = 10 * 1024 * 1024
const PLAN_TYPES = ['application/pdf', 'image/jpeg', 'image/png']
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_PATTERN = /^\+?[\d\s]{6,}$/

/** Field order on the page: errors are listed and focused in this order. */
export const FIELD_ORDER: ContactField[] = ['name', 'email', 'phone', 'service', 'budget', 'province', 'place', 'message', 'plan', 'consent']

const EMPTY: ContactFormValues = { name: '', email: '', phone: '', service: '', budget: '', province: '', place: '', message: '', consent: false }

const validate = (values: ContactFormValues, plan: File | null): Partial<Record<ContactField, ContactErrorCode>> => {
  const errors: Partial<Record<ContactField, ContactErrorCode>> = {}
  if (!values.name.trim()) errors.name = 'name'
  if (!values.email.trim()) errors.email = 'email'
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'emailFormat'
  if (values.phone.trim() && !PHONE_PATTERN.test(values.phone.trim())) errors.phone = 'phone'
  if (!values.service) errors.service = 'service'
  if (!PROVINCES.some((province) => province.id === values.province)) errors.province = 'province'
  if (values.message.trim().length < MESSAGE_MIN_LENGTH) errors.message = 'message'
  if (plan && (!PLAN_TYPES.includes(plan.type) || plan.size > MAX_PLAN_BYTES)) errors.plan = 'plan'
  if (!values.consent) errors.consent = 'consent'
  return errors
}

/**
 * Quote request form, visual only: nothing leaves the page. Errors show for a field once it has been left
 * (blur) or after the first submit, and clear as soon as the value becomes valid. The plan file is only read
 * for its name, type and size.
 */
export const useContactFormViewModel = (initialService: string | null) => {
  const startService = SERVICE_SLUGS.includes(initialService as ServiceSlug) ? (initialService as ServiceSlug) : ''
  const [values, setValues] = useState<ContactFormValues>({ ...EMPTY, service: startService })
  const [plan, setPlan] = useState<File | null>(null)
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [status, setStatus] = useState<'editing' | 'sending' | 'sent'>('editing')

  const allErrors = useMemo(() => validate(values, plan), [values, plan])
  const visibleErrors = useMemo(() => {
    const shown: Partial<Record<ContactField, ContactErrorCode>> = {}
    FIELD_ORDER.forEach((field) => {
      if (allErrors[field] && (submitted || touched[field])) shown[field] = allErrors[field]
    })
    return shown
  }, [allErrors, submitted, touched])

  const update = useCallback(<K extends keyof ContactFormValues>(field: K, value: ContactFormValues[K]) => {
    setValues((current) => ({ ...current, [field]: value }))
  }, [])

  const touch = useCallback((field: ContactField) => setTouched((current) => ({ ...current, [field]: true })), [])

  const choosePlan = useCallback((file: File | null) => {
    setPlan(file)
    setTouched((current) => ({ ...current, plan: true }))
  }, [])

  const submit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      setSubmitted(true)
      if (FIELD_ORDER.some((field) => allErrors[field])) {
        // The summary above the form takes focus, so screen readers hear what to fix.
        requestAnimationFrame(() => document.getElementById('form-errors')?.focus())
        return
      }
      setStatus('sending')
      // A short pause so the sending state is seen; nothing is sent anywhere.
      window.setTimeout(() => setStatus('sent'), 900)
    },
    [allErrors],
  )

  const reset = useCallback(() => {
    setValues({ ...EMPTY })
    setPlan(null)
    setTouched({})
    setSubmitted(false)
    setStatus('editing')
  }, [])

  return { values, plan, errors: visibleErrors, status, update, touch, choosePlan, submit, reset }
}
