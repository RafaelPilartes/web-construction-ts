import type { PagesCopy } from './pagesCopy.interface'
import type { FacadeFinish } from './facadeFinish.type'
import type { PhaseId } from './phase.type'
import type { PhaseCopy } from './phaseCopy.interface'

export interface TitledText {
  title: string
  body: string
}

export interface SectionHeading {
  kicker: string
  title: string
  intro?: string
}

export interface SiteCopy {
  meta: {
    title: string
    description: string
  }
  header: {
    homeLabel: string
    languageLabel: string
    navLabel: string
    nav: { build: string; showcase: string; services: string; quote: string }
    skipToContent: string
    cta: string
  }
  intro: {
    eyebrow: string
  }
  phases: Record<PhaseId, PhaseCopy>
  rail: {
    label: string
    phaseOf: string
  }
  scene: {
    loading: string
    progress: string
  }
  showcase: SectionHeading & {
    hint: string
    hintTouch: string
    modelLabel: string
    keyboardHint: string
    facadeLabel: string
    finishes: Record<FacadeFinish, string>
    lightLabel: string
    day: string
    night: string
    viewLabel: string
    assembled: string
    exploded: string
    zoomIn: string
    zoomOut: string
    reset: string
    staticNote: string
    stillAlt: string
  }
  services: SectionHeading & { items: TitledText[] }
  process: SectionHeading & { steps: TitledText[] }
  works: SectionHeading & {
    badge: string
    note: string
    coverAlt: string
    items: (TitledText & { alt: string })[]
  }
  materials: SectionHeading & { items: (TitledText & { id: 'cal' | 'laterite' | 'madeira' | 'betao' })[] }
  quote: SectionHeading & {
    demoNotice: string
    fields: {
      name: string
      email: string
      phone: string
      optional: string
      projectType: string
      projectTypes: string[]
      location: string
      message: string
      messagePlaceholder: string
    }
    submit: string
    required: string
    sentTitle: string
    sentBody: string
    sendAnother: string
  }
  footer: {
    tagline: string
    contactsLabel: string
    email: string
    phone: string
    address: string
    contactsNote: string
    disclaimer: string
  }
  pages: PagesCopy
}
