import type { SectionHeading, TitledText } from './siteCopy.interface'

/** Interface text of the site pages (labels, headings, buttons). The company's content lives in src/content/. */
export interface PagesCopy {
  nav: {
    label: string
    home: string
    services: string
    projects: string
    about: string
    partners: string
    careers: string
    contact: string
    quote: string
    menu: string
    close: string
    skipToContent: string
  }
  common: {
    demo: string
    viewAll: string
    seeProject: string
    seeService: string
    projectsCount: (count: number) => string
    since: (year: number) => string
    whatsapp: string
    breadcrumbHome: string
  }
  footer: {
    tagline: string
    navTitle: string
    servicesTitle: string
    contactTitle: string
    hoursTitle: string
    followTitle: string
    licence: string
    disclaimer: string
    backToTop: string
  }
  home: {
    services: SectionHeading & { all: string }
    process: SectionHeading & { steps: (TitledText & { tag: string })[] }
    works: SectionHeading & { cta: string; coverNote: string }
    decisions: SectionHeading & {
      items: (TitledText & { id: 'soil' | 'sun' | 'water' | 'level' | 'materials'; note: string })[]
      materialsLabel: string
    }
    numbers: SectionHeading
    /** Words of the band that runs before the before/after section, and of the one before the closing call. */
    band: string[]
    bandSecond: string[]
    beforeAfter: SectionHeading & { pick: string; hint: string; cta: string }
    partners: SectionHeading & { cta: string }
    cta: SectionHeading & { primary: string; secondary: string }
  }
  services: SectionHeading & {
    includesTitle: string
    processTitle: string
    relatedTitle: string
    faqTitle: string
    faqLead: string
    otherTitle: string
    ctaTitle: string
    ctaBody: string
    ctaButton: string
    noRelated: string
  }
  projects: SectionHeading & {
    filterType: string
    filterProvince: string
    all: string
    allProvinces: string
    results: (count: number) => string
    empty: string
    clear: string
    mapTitle: string
    mapHint: string
    showroom: {
      kicker: string
      title: string
      pick: string
      count: (index: number, total: number) => string
      see: string
      similar: string
    }
  }
  project: {
    back: string
    specsTitle: string
    location: string
    year: string
    service: string
    challenge: string
    solution: string
    beforeAfter: string
    beforeAfterHint: string
    sliderLabel: string
    gallery: string
    openPhoto: (index: number, total: number) => string
    closePhoto: string
    previousPhoto: string
    nextPhoto: string
    mapTitle: string
    nextProject: string
    photoNote: string
  }
  about: SectionHeading & {
    timeline: SectionHeading & { founded: string }
    founder: { kicker: string; title: string }
    values: SectionHeading
    team: SectionHeading & { note: string }
    credentials: SectionHeading & { license: string; certification: string; validUntil: string; note: string }
    safety: SectionHeading & { practicesTitle: string }
    press: SectionHeading
    careersCta: string
  }
  partners: SectionHeading & {
    clients: string
    suppliers: string
    note: string
    ctaTitle: string
    ctaBody: string
    ctaButton: string
  }
  careers: SectionHeading & {
    perksTitle: string
    perks: TitledText[]
    openingsTitle: string
    requirements: string
    apply: string
    applySubject: (title: string) => string
    spontaneousTitle: string
    spontaneousBody: string
    spontaneousButton: string
  }
  contact: SectionHeading & {
    channelsTitle: string
    phone: string
    whatsapp: string
    email: string
    address: string
    hours: string
    mapTitle: string
    mapNote: string
    faqTitle: string
  }
  form: {
    title: string
    intro: string
    demoNotice: string
    required: string
    optional: string
    fields: {
      name: { label: string; placeholder: string }
      email: { label: string; placeholder: string }
      phone: { label: string; placeholder: string }
      service: { label: string }
      budget: { label: string; placeholder: string; options: string[] }
      province: { label: string; placeholder: string }
      place: { label: string; placeholder: string }
      message: { label: string; placeholder: string; hint: (count: number, min: number) => string }
      plan: { label: string; button: string; hint: string; remove: string; chosen: (name: string) => string }
      consent: { label: string }
    }
    errors: {
      summary: (count: number) => string
      name: string
      email: string
      emailFormat: string
      phone: string
      service: string
      province: string
      message: (min: number) => string
      plan: string
      consent: string
    }
    submit: string
    sending: string
    success: { title: string; body: string; summary: string; again: string }
  }
  notFound: { kicker: string; title: string; body: string; cta: string }
}
