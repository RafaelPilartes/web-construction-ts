import type { DemoFlag, Localized } from './localized.type'
import type { ServiceSlug } from './service.interface'

export interface TeamMember extends DemoFlag {
  name: string
  role: Localized
  /** Year they joined. */
  since: number
}

export type PartnerKind = 'client' | 'supplier'

/** Logos are drawn in code (components/PartnerLogo.tsx), one per id. */
export type PartnerLogoId =
  | 'planalto'
  | 'baia-azul'
  | 'mulemba'
  | 'kanjala'
  | 'esperanca'
  | 'fontes-claras'
  | 'betoes-morro'
  | 'ferro-malha'
  | 'tubagem-atlantico'
  | 'asfaltos-sul'
  | 'vidros-horizonte'
  | 'furomax'
  | 'linha-dupla'
  | 'terra-firme'

export interface Partner extends DemoFlag {
  id: PartnerLogoId
  name: string
  kind: PartnerKind
  sector: Localized
  since: number
}

export interface FaqItem extends DemoFlag {
  /** 'geral' for company-wide questions, otherwise the service it belongs to. */
  topic: ServiceSlug | 'geral'
  question: Localized
  answer: Localized
}

export interface JobOpening extends DemoFlag {
  slug: string
  title: Localized
  place: string
  type: Localized
  summary: Localized
  requirements: Localized<string[]>
}

export interface PressItem extends DemoFlag {
  outlet: string
  date: string
  title: Localized
}
