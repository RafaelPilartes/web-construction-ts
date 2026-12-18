import type { DemoFlag, Localized } from './localized.type'
import type { Photo } from './photo.interface'

export interface ContactChannel {
  /** As shown on the page. */
  display: string
  /** Value used in the link (tel:, mailto:, wa.me). */
  href: string
}

export interface CompanyContacts extends DemoFlag {
  phone: ContactChannel
  whatsapp: ContactChannel
  email: ContactChannel
  address: Localized<string[]>
  hours: Localized<string[]>
  /** Office position, in degrees, for the map pin. */
  lon: number
  lat: number
}

export interface CompanyStat extends DemoFlag {
  /** Number the counter runs up to. */
  value: number
  /** Text after the number, e.g. " km" or "+". */
  suffix?: string
  label: Localized
}

export interface Milestone extends DemoFlag {
  year: number
  title: Localized
  body: Localized
}

export interface CompanyValue {
  title: Localized
  body: Localized
}

export interface Credential extends DemoFlag {
  kind: 'license' | 'certification'
  title: Localized
  code: string
  scope: Localized
  validUntil: string
}

export interface FounderMessage extends DemoFlag {
  name: string
  role: Localized
  photo: Photo
  quote: Localized
  message: Localized<string[]>
}

export interface SafetyInfo extends DemoFlag {
  intro: Localized
  stats: CompanyStat[]
  practices: Localized<string[]>
  photo: Photo
}

export interface Company extends DemoFlag {
  name: string
  legalName: string
  foundedYear: number
  foundedIn: string
  tagline: Localized
  contacts: CompanyContacts
  stats: CompanyStat[]
  timeline: Milestone[]
  values: CompanyValue[]
  credentials: Credential[]
  founder: FounderMessage
  safety: SafetyInfo
  social: { label: string; href: string }[]
}
