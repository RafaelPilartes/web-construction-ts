# Soleira · web-construction-ts

UI Lab project: the website of a **fictional** house builder. Interface only, no backend.
A single fixed three.js scene sits behind the page, and scrolling (scrubbed) builds the house in six stops,
from the marked plot to the inside of the living room.

> Phase 1 is done: the scene and its six text blocks. The rest of the page is still empty.

## Stack

Vite · React 19 · TypeScript · Tailwind CSS 4 · three · @react-three/fiber · @react-three/drei ·
GSAP + ScrollTrigger (`@gsap/react`) · Lenis.

```bash
npm install
npm run dev            # http://localhost:5173
npm run build
```

The capture scripts need the dev server running and Google Chrome installed (they use `playwright-core` with `channel: 'chrome'`):

| Script | What it does |
|---|---|
| `npm run capture:stills -- http://localhost:5173/` | Renders the six still images (`public/stills/`) and the loading posters |
| `npm run capture:review -- http://localhost:5173/` | Screenshots each stop at 1440 px and 390 px into `captures/review/` |
| `npm run capture:door -- http://localhost:5173/` | Screenshots the walk through the front door |
| `npm run capture:walkthrough -- http://localhost:5173/` | Short desktop video, plus the page with the 3D module slow and blocked |
| `npm run check:reduced-motion` | Full-page screenshots with `prefers-reduced-motion: reduce` (expects port 5179) |

## How the page works

- **Text first.** The six stops are plain HTML sections (`src/components/PhaseSection.tsx`). The 3D module
  (`src/scene/ConstructionScene.tsx`) is lazy-loaded. Until it draws, the stage shows a still of stop 1 framed
  exactly like the live scene. If the module fails to load, an error boundary keeps the still and the page.
- **One timeline.** `src/scene/buildConstructionTimeline.ts` builds a single paused GSAP timeline over the named
  parts. One time unit = one stop-to-stop transition (0 → 5). Each transition plays inside ~0.1–0.9 of its unit,
  so the model holds still while a text block is read.
- **Scroll → scene.** `useSceneScrollDriver` scrubs a shared progress value (0–1) across the phases container,
  and `SceneDirector` applies it to the timeline and the camera each frame, with no React re-renders.
- **Phones.** `deviceTierService` picks a `low` tier for small screens, touch devices or ≤ 4 cores:
  1024 px shadow map, fewer shadow casters, low-poly trees, no small furniture details, DPR capped at 1.5.
  Same six stops, with phone-specific camera keyframes.
- **Reduced motion / no WebGL.** No canvas, no Lenis, no scroll animation: each stop is shown as a still image
  of the scene (`public/stills/{desktop,mobile}/phase-N.jpg`) next to its text.

### The house, part by part (`src/scene/parts/`)

`Terrain` (model base, setting-out marks, path, trees) · `Foundation` · `Slab` · `Columns` · `Beams` · `Walls`
(built around their openings by `wallGeometry.ts`) · `Windows` · `Door` (with its threshold stone) · `Roof` ·
`LivingRoom` (furniture modelled in code, and the interior lights). All sizes are in
`src/constants/houseLayout.constant.ts`.

## Folder structure

```
src/
├── components/   React UI (header, sections, rail, stage, logo)
├── constants/    phases, layout measurements, camera keyframes, colours, media queries
├── hooks/        media queries, Lenis, ScrollTrigger drivers, locale
├── locales/      pt.ts (default) and en.ts
├── pages/        HomePage, CapturePage (scene-only view for the still captures)
├── scene/        everything three.js: canvas, lights, director, timeline, parts/
├── services/     locale storage, scene progress store, WebGL and device detection, GSAP setup
├── types/        *.type.ts and *.interface.ts, one per file
└── viewmodels/   useHomeViewModel
```

Code, files and names are in English. Visible text is in Portuguese (Angola/Portugal) by default, with English
in `src/locales/en.ts`. The language toggle is in the header and the choice is stored in `localStorage`.

## Brand

**Soleira** is the threshold stone under a front door. It is the line you step over to go from the building site
into a home, and it is exactly where the scroll ends. The name is short, it is ordinary Portuguese and it belongs to
the building trade. A web search on 2026-12-18 found no builder, real-estate or engineering company called Soleira
in Angola. It is a fictional brand.

### Logo

`public/brand/soleira-symbol.svg` · `public/brand/soleira-lockup.svg` · favicon `public/favicon.svg`

A doorway (two jambs and a lintel) stands on a wider laterite bar, the soleira itself. A wedge of late-afternoon
light falls through the opening. It is drawn on a 48-unit grid and works from 16 px upward. The wordmark is
lowercase Archivo at 125 % width and weight 700.

### Palette

| Token | Hex | Use |
|---|---|---|
| `cal` (lime plaster) | `#F3EEE6` | Background, cards |
| `areia` (sand) | `#E3D3BC` | Model base, image placeholders |
| `laterite` | `#B4532A` | Accent: roof, threshold, active state. Large text only on `cal` |
| `laterite-deep` | `#8F3F1F` | Roof edges |
| `luz` (late sun) | `#EDB45E` | Light in the symbol, text selection |
| `betao` (concrete) | `#8E8A82` | Structure tones |
| `grafite` | `#1F1E1B` | Text, symbol |
| `grafite-soft` | `#4A4741` | Body text |

Laterite is the red earth of much of Angola. Together with lime plaster and raw concrete, the palette is the
palette of a building site in the late afternoon.

### Typography

- **Archivo** (variable, width axis 62–125 %), used for both display and text. Headings use about 118 % width and
  weight 720 (`.font-display`). Its wide, engineered letterforms suit a builder.
- **IBM Plex Mono**: small technical labels (stop numbers, stage names, the language switch), like the notes on a drawing.

## Rules this project follows

- There are no invented figures, clients or testimonials shown as real. The footer says the brand is fictional.
- Nothing is copied from the reference layouts in `ui-lab/references/research.md`.
- `img2threejs` and `reanimate` are not used.

## Agent skills

Their licences are copied next to them. Two of Emil's skills were left out because they don't apply to a React
web project: `write-swift` and `animate-expo`.
