import { useCallback, useState, type FormEvent } from 'react'

export interface QuoteFormValues {
  name: string
  email: string
  phone: string
  projectType: string
  location: string
  message: string
}

type QuoteField = keyof QuoteFormValues

const EMPTY: QuoteFormValues = { name: '', email: '', phone: '', projectType: '', location: '', message: '' }
const REQUIRED: QuoteField[] = ['name', 'email', 'projectType', 'location']
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Visual-only quote form: validates on submit and shows a "simulated" confirmation. Nothing leaves the page. */
export const useQuoteFormViewModel = () => {
  const [values, setValues] = useState<QuoteFormValues>(EMPTY)
  const [invalid, setInvalid] = useState<QuoteField[]>([])
  const [sent, setSent] = useState(false)

  const update = useCallback((field: QuoteField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    setInvalid((current) => current.filter((item) => item !== field))
  }, [])

  const submit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      const missing = REQUIRED.filter((field) => values[field].trim() === '')
      if (values.email.trim() !== '' && !EMAIL_PATTERN.test(values.email.trim())) missing.push('email')
      setInvalid(missing)
      if (missing.length > 0) {
        event.currentTarget.querySelector<HTMLElement>(`[name="${missing[0]}"]`)?.focus()
        return
      }
      setSent(true)
    },
    [values],
  )

  const reset = useCallback(() => {
    setValues(EMPTY)
    setInvalid([])
    setSent(false)
  }, [])

  return { values, invalid, sent, update, submit, reset, isRequired: (field: QuoteField) => REQUIRED.includes(field) }
}
