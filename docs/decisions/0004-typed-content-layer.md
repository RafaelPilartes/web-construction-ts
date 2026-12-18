# 0004 · All company content in typed data files

**Status:** accepted

**Context.** Soleira is fictional, but the site is meant to be reused for a real builder later. Content spread across
components would make that a rewrite.

**Decision.** Services, works, company facts, people, partners, FAQ, jobs, press and page photos live in
`src/content/`, typed by `src/types/content/`. Every visible string is `{ pt, en }`; every invented record has
`demo: true`. Interface text stays in `src/locales/`.

**Consequences.** Moving to a real company means editing data and photos and searching for `demo: true`. Components
stay generic. Adding a field means touching the type, the data and the component that shows it.
