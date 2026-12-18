import type { DemoFlag, Localized } from './localized.type'
import type { Photo } from './photo.interface'

/** The kinds of work the company does. Projects are filed under one of them. */
export type ServiceSlug =
  | 'moradias-e-edificios'
  | 'estradas-e-pavimentacao'
  | 'obras-publicas'
  | 'agua-e-saneamento'
  | 'remodelacoes'
  | 'fiscalizacao'

export interface ServiceFact {
  value: string
  label: Localized
}

export interface ServiceStep {
  title: Localized
  body: Localized
}

export interface Service extends DemoFlag {
  slug: ServiceSlug
  title: Localized
  /** One line, for cards and menus. */
  short: Localized
  intro: Localized
  includes: Localized<string[]>
  process: ServiceStep[]
  facts: ServiceFact[]
  photo: Photo
}
