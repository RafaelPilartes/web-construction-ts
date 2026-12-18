# Soleira · web-construction-ts

UI Lab project: the website of a **fictional** house builder. Interface only, no backend.
A single fixed three.js scene sits behind the page. Scrolling (scrubbed) builds a contemporary two-storey house
in six stops, from the marked plot to the inside of the living room. "A tua casa" then turns the same model into an
interactive object, and content sections follow.

> Phase 2 is done: the new house and setting, "A tua casa", and the content sections. Section block layouts are in
> `docs/sections.md`.

## Stack

Vite · React 19 · TypeScript · Tailwind CSS 4 · three · @react-three/fiber · @react-three/drei ·
GSAP + ScrollTrigger (`@gsap/react`) · Lenis.

```bash
npm install
npm run dev            # http://localhost:5173
npm run lint           # oxlint over src and scripts
npm run build
```

The capture scripts need the dev server running and Google Chrome installed (they use `playwright-core` with
`channel: 'chrome'`). Pass the dev URL as the first argument (the default is `http://localhost:5179/`):

| Script | What it does |
|---|---|
| `npm run capture:stills -- <url> [--only=stops\|posters\|showcase\|works]` | Renders every image the page uses from the scene: stop stills, loading posters, the 12 "A tua casa" states (×2 layouts) and the 3 concept images |
| `npm run capture:review -- <url> <outDir>` | Each stop, "A tua casa" (day, rotated, night, exploded, laterite) and the whole page as slices, at 1440 px and 390 px |
| `npm run capture:showcase -- <url>` | Quick check of "A tua casa" only |
| `npm run capture:door -- <url>` | The walk through the front door |
| `npm run capture:walkthrough -- <url>` | Short desktop video, plus the page with the 3D module slow and blocked |
| `npm run check:reduced-motion -- <outDir>` | Full-page screenshots with `prefers-reduced-motion: reduce` |

## How the page works

- **Text first.** The six stops are plain HTML sections. The 3D module (`src/scene/ConstructionScene.tsx`) is
  lazy-loaded. Until it draws, the stage shows a still of stop 1 framed exactly like the live scene. If the module
  fails, an error boundary keeps the still and the page.
- **One timeline.** `src/scene/buildConstructionTimeline.ts` is a single paused GSAP timeline over the named parts.
  One time unit equals one stop-to-stop transition (0 → 5). Transitions play inside each unit, so the model holds
  still while a text block is read.
- **Scroll → scene.** `useSceneScrollDriver` scrubs a shared progress value across the six stops. `SceneDirector`
  applies it to the timeline and the camera every frame, with no React re-renders.
- **"A tua casa".** As the section scrolls in, `useShowcaseScroll` walks the camera back out through the door and up
  to an orbit around the finished house. `useOrbitControls` handles the controls:
  - drag rotates the model; on touch only sideways swipes rotate, so vertical swipes still scroll the page;
  - two-finger pinch zooms;
  - arrow keys and + / − work while the model has focus;
  - the − / + / ⟲ buttons zoom and reset the view.

  The angle and zoom are clamped in `src/constants/orbit.constant.ts`, and the camera never goes below the ground.
  The facade, light and exploded-view options write to `showcaseStore`, and `ShowcaseEffects` eases the scene towards
  them. Night and the exploded view switch off again when you scroll back up into the build. The facade colour stays:
  it is your house.
- **Rendering pauses** once the opaque content covers the scene.
- **Phones.** `deviceTierService` picks a `low` tier for small screens, touch devices or ≤ 4 cores. The low tier has:
  - a 1024 px shadow map and fewer shadow casters;
  - half the neighbours and street trees;
  - low-poly vegetation, wider slat spacing and no small furniture details;
  - fewer point lights and the DPR capped at 1.5.

  The six stops are the same, with camera keyframes made for a portrait screen.
- **Reduced motion / no WebGL.** There is no canvas, no Lenis and no scroll animation. Each stop shows a still of the
  scene next to its text. "A tua casa" swaps between pre-rendered stills as the options change. Content entrances
  are switched off in CSS.

### The house, part by part (`src/scene/parts/`)

Contemporary two-storey house, of the kind going up in Luanda / Talatona. Its parts:

- **Structure:** `Foundation` · `Slab` · `Columns` (ground / upper) · `Beams` (ground / upper) · `UpperSlab`
  (with the cantilevered balcony, the entrance canopy and the garage roof).
- **Envelope:** `Walls` (per storey, render outside and plaster inside, built around their openings) · `Windows`
  (thin dark frames, tinted glass with a light reflection) · `Door` (with its laterite threshold, the soleira) ·
  `Garage` (slatted door) · `Balcony` (glass guard) · `Screen` (timber brise) · `Roof` (flat roof with parapet) and
  `GarageParapet`.
- **Interiors:** `Interiors` (living room, kitchen, bedroom, study).
- **Outdoors:** `Plot` (bare earth and setting-out marks) · `Lawn` · `Pool` (deck, water, pool light) · `Garden`
  (driveway, path, hedges, palms, trees) · `BoundaryWall` · `Gate`.
- **Setting:** `Site` (street, sidewalks, lamps, street trees, plain neighbours). `SceneEnvironment` adds the sky dome,
  distance fog and the environment map used for reflections.

The house is grouped by level (ground, upper, roof) for the exploded view. All sizes are in
`src/constants/houseLayout.constant.ts`, and the street and neighbours are in `siteLayout.constant.ts`.

### Stop by stop

1. Plot: bare earth, chalk outline, stakes and strings.
2. The marks sink; the footings and then the slabs rise out of the ground.
3. Ground columns and beams, the first-floor slab, then the upper columns and beams.
4. Walls of both storeys, glazing, the door, the garage door, the balcony glass and the timber screen.
5. Roof and parapets; interiors, lawn, pool, boundary wall, garden and gates.
6. Walk up to the door, which opens; step into the living room as the lamps come on.

## Content sections

Services (4) · process (5 steps, with a line that draws in and steps that land on it) · three example projects,
clearly labelled as concepts, with images rendered from the scene · material samples (CSS textures that lift and
catch a sweep of light on hover) · a visual-only quote form that validates, then says nothing was sent · a footer with
fictional contacts and the concept-project notice. There are no invented figures, clients or testimonials.

Micro-interactions follow the Emil Kowalski skills:

- `--ease-out` is `cubic-bezier(0.23, 1, 0.32, 1)`; UI motion stays under 300 ms.
- Presses use `scale(0.97)` over 160 ms.
- Hover effects only apply on devices that really hover (the `hover-fine:` variant).
- Group entrances use non-uniform delays and fire once. Nothing animates in from `scale(0)`.

## Page motion (outside the 3D)

All of it is switched off by `prefers-reduced-motion`.

- **Opening (`IntroOverlay`):** on every full page load the Soleira doorway is drawn, the light falls through it, the
  threshold stone slides in and the wordmark rises letter by letter. The curtain then lifts, in about 1.8 s. It never
  waits for the 3D.
- **Titles (`useSplitReveal`, `useHeroReveal`):** they rise out of a mask, line by line in the content sections and
  letter by letter in "A tua casa", using GSAP SplitText with `autoSplit`. Split elements are keyed by their text, so a
  language switch remounts them cleanly.
- **Colour per section (`useContentMotion`):** the page background and ink fade between themes as sections arrive:
  cal → areia → grafite (works) → cal → laterite (quote). With reduced motion, each section keeps its own colours
  instead.
- **Image across sections:** the finished house leaves the process section and lands, larger, as the cover of the
  works strip. It uses GSAP Flip with two images sharing `data-flip-id`, so React never has to move a DOM node. It
  flies back if you scroll up.
- **Works strip:** pinned and moving sideways with the scroll. The images drift inside their frames and a progress line
  fills underneath. With reduced motion (or no WebGL) it is a plain grid.
- **Cards (`useTiltCards`):** work cards and material samples lean towards the pointer and carry a glare. Fine
  pointers only.
- **Buttons and links:** press feedback, nav links with an underline that grows, a "Pedir orçamento" button whose
  arrow steps forward, and a language switch with a sliding indicator.

Check scripts: `capture:intro`, `capture:motion` (Flip, strip and hover) and `check:tilt`.

## Folder structure

```
src/
├── components/   React UI (header, stop sections, rail, stage, showcase, content sections, footer)
├── constants/    phases, house and site layout, camera keyframes, orbit limits, colours, finishes
├── hooks/        media queries, Lenis, ScrollTrigger drivers, orbit controls, reveals, locale
├── locales/      pt.ts (default) and en.ts
├── pages/        HomePage, CapturePage (scene-only views for the image captures)
├── scene/        everything three.js: canvas, environment, lights, director, timeline, effects, parts/
├── services/     locale storage, scene progress and showcase stores, WebGL and device detection, GSAP setup
├── types/        *.type.ts and *.interface.ts, one per file
└── viewmodels/   home, showcase and quote form view models
```

Code, files and names are in English. Visible text is in Portuguese (Angola/Portugal) by default, with English in
`src/locales/en.ts`.

Lint note: three.js objects are mutated on purpose inside `useFrame` and effects, which is the react-three-fiber
pattern. For that reason `.oxlintrc.json` turns off `react/immutability` for `src/scene/**` only.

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

- There are no invented figures, clients or testimonials shown as real. The example projects are labelled as concepts,
  and the contacts are marked as fictional: the email uses the reserved `.example` domain and the phone number is all zeros.
- Nothing is copied from the reference layouts in `ui-lab/references/research.md`.
- `img2threejs` and `reanimate` are not used.

## Agent skills

Their licences are copied next to them. Two of Emil's skills were left out because they don't apply to a React
web project: `write-swift` and `animate-expo`.
