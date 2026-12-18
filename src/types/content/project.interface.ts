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

/** The colour a work brings to the showroom: its ground and whether text on it is light or dark. */
export interface ProjectTone {
  bg: string
  ink: 'light' | 'dark'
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
  /** Ground colour in the showroom, taken from the work's own palette (asphalt, laterite, lime…). */
  tone: ProjectTone
  /** Shown in the sideways strip on the home page and the showroom on the works page. */
  featured?: boolean
}
