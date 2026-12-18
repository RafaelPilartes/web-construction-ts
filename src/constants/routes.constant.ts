import type { ServiceSlug } from '../types/content/service.interface'

/** Page paths, in Portuguese (the site's main language). */
export const ROUTES = {
  home: '/',
  services: '/servicos',
  projects: '/obras',
  about: '/sobre',
  partners: '/parceiros',
  careers: '/carreiras',
  contact: '/contactos',
} as const

export const serviceRoute = (slug: ServiceSlug): string => `${ROUTES.services}/${slug}`
export const projectRoute = (slug: string): string => `${ROUTES.projects}/${slug}`

/** Id of the quote form on the contacts page. `?tipo=<service>` preselects the type of work. */
export const CONTACT_FORM_ID = 'pedido'
export const contactFormRoute = (service?: ServiceSlug): string =>
  `${ROUTES.contact}${service ? `?tipo=${service}` : ''}#${CONTACT_FORM_ID}`
