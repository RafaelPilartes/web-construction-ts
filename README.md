# Soleira · web-construction-ts

**A concept website for a fictional building and civil-works company in Angola.** Part of Rafael Pilartes' UI Lab.
On the home page, scrolling builds a two-storey house in 3D, from the marked plot to the living room. The house then
becomes an interactive model, and the rest of the site covers the company: services, a portfolio of works with a map
of Angola, the company's story, partners, careers and a quote form.

**Live demo:** https://soleira-rafaelpilartes.vercel.app

> Soleira does not exist. The brand, works, figures, people, partners, licences and contacts are invented (and
> marked `demo: true` in the data). The photos are free-licence stock and do not show Soleira works. Interface only:
> nothing is sent or stored.

## Screenshots

Taken after the opening screen and the entrance animations have finished (`npm run capture:docs`).

| Desktop (1440 px) | Phone (390 px) |
|---|---|
| ![Home, first build stop](docs/screenshots/desktop/01-home-opening-stop.webp) | ![Home, first build stop on a phone](docs/screenshots/mobile/01-home-opening-stop.webp) |
| ![Home, interior stop](docs/screenshots/desktop/02-home-interior-stop.webp) | ![Home, interior stop on a phone](docs/screenshots/mobile/02-home-interior-stop.webp) |
| ![The interactive model, "A tua casa"](docs/screenshots/desktop/03-home-your-home.webp) | ![The interactive model on a phone](docs/screenshots/mobile/03-home-your-home.webp) |
| ![Service cards](docs/screenshots/desktop/04-home-services.webp) | ![Service cards on a phone](docs/screenshots/mobile/04-home-services.webp) |
| ![Before and after divider](docs/screenshots/desktop/05-home-before-after.webp) | ![Before and after on a phone](docs/screenshots/mobile/05-home-before-after.webp) |
| ![Works showroom](docs/screenshots/desktop/07-works-showroom.webp) | ![Works showroom on a phone](docs/screenshots/mobile/07-works-showroom.webp) |
| ![A work page](docs/screenshots/desktop/08-work-page.webp) | ![A work page on a phone](docs/screenshots/mobile/08-work-page.webp) |
| ![About, founder's message](docs/screenshots/desktop/09-about-founder.webp) | ![About on a phone](docs/screenshots/mobile/09-about-founder.webp) |
| ![Quote form](docs/screenshots/desktop/10-contact-form.webp) | ![Quote form on a phone](docs/screenshots/mobile/10-contact-form.webp) |

More in [`docs/screenshots/`](docs/screenshots/) (services page and the 404 page).

## Stack

Vite 8 · React 19 · TypeScript · React Router 7 · Tailwind CSS 4 · three · @react-three/fiber · @react-three/drei ·
GSAP + ScrollTrigger, SplitText and Flip (`@gsap/react`) · Lenis. Dev only: oxlint, Playwright (`playwright-core`,
with the installed Chrome) for captures, sharp for the photo pipeline.

## Run it locally (under 5 minutes)

Requirements: Node 20.19+ or 22.12+, npm, and Google Chrome only if you want to run the capture scripts.

```bash
git clone https://github.com/RafaelPilartes/web-construction-ts.git
cd web-construction-ts
npm install          # about a minute
npm run dev          # http://localhost:5173
```

```bash
npm run lint         # oxlint over src and scripts
npm run build        # type-check and production build into dist/
npm run preview      # serve dist/ locally
```

No environment variables or API keys are needed.

### Scripts

The capture scripts need the dev server running and Google Chrome installed. Pass the dev URL as the first argument.

| Script | What it does |
|---|---|
| `npm run capture:docs -- <url>` | The README screenshots in `docs/screenshots/`, after the opening and animations finish |
| `npm run capture:pages -- <url> <outDir>` | Every inner page, scrolled through and captured whole, at 1440 px and 390 px |
| `npm run capture:review -- <url> <outDir>` | Each build stop, "A tua casa" states and the home page as slices |
| `npm run capture:stills -- <url>` | Renders the stills the page uses in place of the 3D (loading poster, reduced motion) |
| `npm run photos` | Downloads the photos in `scripts/photo-sources.json` and gives them the shared colour grade |
| `npm run check:reduced-motion -- <outDir>` | Full-page screenshots with `prefers-reduced-motion: reduce` |

Captures and videos go to `captures/`, which is ignored by git.

## Project structure

```
src/
├── content/      the company's content: services, works, company, people, provinces, page photos (typed, PT/EN)
├── components/   UI: layout/ (shell, header, footer, transitions), home/, about/, contact/, projects/, ui/
├── pages/        one component per route
├── scene/        three.js: canvas, environment, lights, director, timeline, effects, parts/ (the house in code)
├── hooks/        locale, reveals, page motion, scroll drivers, orbit controls
├── viewmodels/   home, showcase and contact form logic
├── services/     GSAP setup, stores, scroll handle, loading milestones, device detection
├── constants/    routes, layout, camera keyframes, colours, Angola outline
├── locales/      interface text in Portuguese (default) and English
└── types/        one type or interface per file
docs/
├── architecture.md   layers, routing, the 3D scene flow
├── decisions/        short architecture decision records
└── screenshots/      README screenshots
public/
├── photos/       graded free-licence photos (800 and 1600 px WebP)
├── stills/       renders of the scene used before and instead of the 3D
└── brand/        logo files
```

Read [`docs/architecture.md`](docs/architecture.md) for how the layers fit and how scroll drives the 3D scene.

## Pages

| Path | Page |
|---|---|
| `/` | The 3D build in six stops, the interactive model, services, process, works strip, before/after, decisions on the plot, numbers and partners |
| `/servicos`, `/servicos/:slug` | Services overview and one page per service |
| `/obras`, `/obras/:slug` | Works showroom and portfolio (filters by type and province, map of Angola), and one page per work |
| `/sobre` | History timeline, founder's message, values, team, licences, site safety, press |
| `/parceiros` | Wall of fictional client and supplier logos, drawn in code |
| `/carreiras` | What the company offers and open positions |
| `/contactos` | Quote form (visual only), contacts, map, FAQ |

## Key decisions

- **The house is modelled in code** so every part can be animated by name ([ADR 0001](docs/decisions/0001-house-modelled-in-code.md)).
- **One paused GSAP timeline, scrubbed by scroll**, with no React re-render per frame ([ADR 0002](docs/decisions/0002-one-scrubbed-timeline.md)).
- **Text first:** the 3D is lazy-loaded with a still in its place; no WebGL or reduced motion gets stills only ([ADR 0003](docs/decisions/0003-text-first-lazy-3d.md)).
- **All content in typed data files** so the site can move to a real company without touching components ([ADR 0004](docs/decisions/0004-typed-content-layer.md)).
- **Single-page app with a shared shell:** the opening plays once per full load; pages change behind a curtain ([ADR 0005](docs/decisions/0005-spa-with-curtain-transitions.md)).
- **Pieces below pinned sections measure scroll from the DOM**, so pins never shift them ([ADR 0006](docs/decisions/0006-dom-measured-scroll-for-pieces-below-pins.md)).
- **Motion respects `prefers-reduced-motion`** everywhere: no canvas, no smooth scroll, no entrances.

## Brand

**Soleira** is the threshold stone under a front door: the line you step over from the building site into a home,
and exactly where the scroll ends. Fictional brand; a web search on 2026-12-18 found no builder, real-estate or
engineering company with that name in Angola.

| Token | Hex | Use |
|---|---|---|
| `cal` (lime plaster) | `#F3EEE6` | Background, cards |
| `areia` (sand) | `#E3D3BC` | Panels, model base |
| `laterite` | `#B4532A` | Accent, threshold, active state |
| `luz` (late sun) | `#EDB45E` | Light in the symbol, highlights |
| `grafite` | `#1F1E1B` | Text, dark sections |

Type: **Archivo** (variable width; headings at about 118 % width) and **IBM Plex Mono** for technical labels.
Logo files are in `public/brand/`.

## Credits and licence

Code: [MIT](LICENSE). Photos keep their own licence (Unsplash License), fonts the SIL Open Font License. Every
photo, font, library and agent skill is listed in [CREDITS.md](CREDITS.md).

---

## Resumo em português

**Soleira** é um projeto conceito do UI Lab de Rafael Pilartes: o site completo de uma empresa de construção civil e
obras públicas **fictícia**, em Angola. No início, o scroll constrói uma moradia em 3D, do terreno marcado à sala, e a
casa passa depois a maqueta interativa. O resto do site mostra a empresa: serviços, obras com filtros e mapa de
Angola, história e fundador, parceiros, carreiras e um pedido de orçamento (só visual, nada é enviado).

- **Demo:** https://soleira-rafaelpilartes.vercel.app
- **Correr localmente:** `npm install` e `npm run dev` (Node 20.19+). Não precisa de variáveis de ambiente.
- **Conteúdo:** tudo em `src/content/`, tipado e em PT/EN. Os registos inventados têm `demo: true`, para trocar
  pelos dados de uma empresa real sem mexer nos componentes.
- **Arquitetura:** [`docs/architecture.md`](docs/architecture.md); decisões em [`docs/decisions/`](docs/decisions/).
- **Licença:** código MIT; as fotografias seguem a licença Unsplash (créditos em [CREDITS.md](CREDITS.md)).

A marca, as obras, os números, as pessoas e os contactos são fictícios.
