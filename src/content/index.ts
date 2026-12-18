/**
 * All the company's content lives in this folder, typed by src/types/content/. Components only read from here,
 * so moving the site to a real company means editing these files (and public/photos/), not the components.
 *
 * Every record has `demo: true` while it is invented. Search for `demo: true` to find what still needs real data.
 */
export { COMPANY } from './company'
export { FAQ, JOBS, PARTNERS, PRESS, TEAM } from './people'
export { PROJECTS, projectBySlug } from './projects'
export { PROVINCES, provinceById } from './provinces'
export { SERVICES, SERVICE_SLUGS, serviceBySlug } from './services'
export { PAGE_PHOTOS } from './pagePhotos'
