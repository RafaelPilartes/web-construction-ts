import type { DemoFlag, Localized } from './localized.type'
import type { Photo } from './photo.interface'
import type { ProvinceId } from './province.type'
import type { ServiceSlug } from './service.interface'

export interface ProjectSpec {
  label: Localized
  value: Localized
}

export interface BeforeAfter {
  before: Photo
  after: Photo
  beforeLabel: Localized
  afterLabel: Localized
}

export interface Project extends DemoFlag {
  slug: string
  title: Localized
  category: ServiceSlug
  province: ProvinceId
  /** Town or neighbourhood. */
  place: string
  year: number
  /** The headline figure shown on cards, e.g. "46 km" or "64 fogos". */
  headline: Localized
  summary: Localized
  challenge: Localized
  solution: Localized
  specs: ProjectSpec[]
  cover: Photo
  gallery: Photo[]
  beforeAfter?: BeforeAfter
  /** Shown in the sideways strip on the home page. */
  featured?: boolean
}
