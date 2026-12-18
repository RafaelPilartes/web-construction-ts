# Soleira · web-construction-ts

UI Lab project: the full website of a **fictional** building and civil-works company in Angola (houses and buildings,
roads and paving, public works, water wells and sanitation, renovations, site supervision). Interface only, no backend.
On the home page a single fixed three.js scene sits behind the page. Scrolling (scrubbed) builds a contemporary
two-storey house in six stops, from the marked plot to the inside of the living room. "A tua casa" then turns the same
model into an interactive object, and content sections follow. Seven more pages cover the rest of the company.

> Phase 3 is done: routes, the inner pages, a typed content layer, the redrawn process and "decisions" sections, and a
> real quote form. Phase 2 section layouts are in `docs/sections.md`.

## Pages (react-router)

| Path | Page |
|---|---|
| `/` | Home: the 3D build, "A tua casa", services, process, works strip, decisions on the plot, numbers and partners, call to action |
| `/servicos` | Services overview |
| `/servicos/:slug` | One page per service: what it includes, how it is done, related works, FAQ, other services |
| `/obras` | Showroom of the featured works (the ground eases to each work's tone), then the portfolio with filters by type and province (kept in the URL: `?tipo=&provincia=`) and a clickable map of Angola |
| `/obras/:slug` | One page per work: cover with the title cut into it, fact sheet, challenge and solution, before/after slider, gallery with a viewer, location on the map, next work |
| `/sobre` | History timeline, founder's message, values, team, licences and certifications, site safety, press |
| `/parceiros` | Wall of (fictional) client and supplier logos, drawn in code |
| `/carreiras` | What we offer and open positions |
| `/contactos` | Quote form, direct contacts, illustrated map, FAQ (`?tipo=<service>#pedido` preselects the type of work) |

- **Opening:** it lives in the shared layout (`SiteLayout`), so it plays once per full page load and never on in-site
  navigation. On the home page it follows the 3D loading; on any other page it only draws the logo.
- **Page transitions (`PageTransitionProvider`, `TransitionLink`):** a curtain in the opening's colour rises, the page
  swaps and jumps to the top while hidden, then the curtain lifts off the top. Back/forward and reduced motion skip it.
- **Smooth scrolling:** the home page keeps its own Lenis (tied to the 3D); the other pages get one from the layout.
- **Header tone:** the bar reads what lies under it on every scroll frame and turns dark over graphite or laterite
  sections, a dark showroom and the footer.
- **Showroom (`WorksShowroom`):** the section's ground is a registered colour property (`--showroom-bg`), so the ground
  and the corner cut into the photo ease together (700 ms). The new photo slides in from the side it was picked on
  (0.8 s, expo out) and the texts swap in (260 ms blur and rise). Each work's tone lives in `projects.ts` (`tone`).
- **Buttons:** the main buttons roll their label up to a copy of itself on hover (`RollLabel`).

## Content (`src/content/`)

Everything the company says lives in typed data files, so the site can be moved to a real company (the plan is the
family business of the author's father) without touching components:

| File | What |
|---|---|
| `company.ts` | Name, contacts, numbers, timeline, values, licences and certifications, founder's message, safety |
| `services.ts` | The six services: texts, what each includes, process steps, figures, photo |
| `projects.ts` | The works: type, province, year, headline figure, fact sheet, challenge and solution, photos, before/after pair |
| `people.ts` | Team, partners, FAQ, job openings, press |
| `pagePhotos.ts` | Photos that open the inner pages |
| `provinces.ts` | Angola's 21 provinces and their capitals (real geography) |

Types are in `src/types/content/`. Every visible string is `{ pt, en }`. Every invented record carries `demo: true`:
search for it to find what still needs real data. The interface text (labels, headings, buttons) stays in
`src/locales/pages.pt.ts` and `pages.en.ts`.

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
| `npm run capture:pages -- <url> <outDir>` | Every inner page, scrolled through and captured whole, at 1440 px and 390 px (`--only=/obras,/sobre`) |
| `npm run photos` | Downloads the photos in `scripts/photo-sources.json` and gives them the shared grade |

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

## Home content sections

- **Services:** six cards with a chamfered corner and a big outlined number. Hovering (or focusing) a card raises
  a photo of that kind of work from the bottom and turns the text to lime; on touch screens the photo is always there.
  The cards rise and unmask in a stagger that follows the grid.
- **Process:** a setting-out line runs down the section and fills with the scroll, with the Soleira doorway riding its
  tip. Each of the five stages lights up when the marker reaches it, and its own line drawing draws itself
  (`components/home/ProcessIllustration.tsx`). The progress is read from the section position, not from a
  ScrollTrigger, so the pins above and below cannot shift it.
- **Works strip:** the featured works, pinned and sliding sideways, after the house cover flies in.
- **Band, then before/after:** a band of trade words runs sideways with the scroll (eased, stops when you stop),
  then one work at a time under a big divider. The divider is a real slider (drag or tap, arrow keys with Shift for
  bigger steps, Home/End), sweeps once to show it moves, and stops the sweep at the first touch. Each half carries its
  word (BEFORE / AFTER) set huge and sized by its own length, so it never reaches the other half. Picking another
  work wipes the new pair in from the side it was picked on.
- **Decisions on the plot:** a cross-section of a plot (sun path, house on its slab, soil layers). Five decisions
  (soil test, orientation, drainage, slab level, materials) each bring their layer forward and animate it.
- **Numbers and partners:** six counters that run up once, then a slow belt of partner logos.
- **Call to action:** quote form, WhatsApp and phone.

Shapes used with care across the site: a small card cut into the corner of a photo with concave fillets
(`CornerTab`, `.corner-tab`), chamfered corners like a drawing title block (`.cut-corner`), and two-column grids whose
right column drops by a course.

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
  cal → areia → grafite (works) → cal → areia → laterite. With reduced motion, each section keeps its own colours
  instead.
- **Image across sections:** the finished house leaves the process section and lands, larger, as the cover of the
  works strip. It uses GSAP Flip with two images sharing `data-flip-id`, so React never has to move a DOM node. It
  flies back if you scroll up.
- **Works strip:** pinned and moving sideways with the scroll. The images drift inside their frames and a progress line
  fills underneath. With reduced motion (or no WebGL) it is a plain grid.
- **Cards (`useTiltCards`):** work and service cards lean towards the pointer and carry a glare. Fine pointers only.
- **Inner pages (`usePageMotion`):** the same entrances, title reveals and card tilt; the About timeline rolls its big
  year as you read; counters run up once; the before/after handle nudges once to show it moves.
- **Buttons and links:** press feedback, nav links with an underline that grows, a "Pedir orçamento" button whose
  arrow steps forward, and a language switch with a sliding indicator.

Check scripts: `capture:intro`, `capture:motion` (Flip, strip and hover) and `check:tilt`.

## Folder structure

```
src/
├── components/   React UI: layout/ (shell, header, footer, transitions), home/, about/, contact/, ui/ (shared blocks)
├── constants/    routes, phases, house and site layout, camera keyframes, orbit limits, colours, Angola outline
├── content/      the company's content (see above)
├── hooks/        media queries, Lenis, ScrollTrigger drivers, orbit controls, reveals, locale
├── locales/      pt.ts (default) and en.ts
├── pages/        one file per route, plus CapturePage (scene-only views for the image captures)
├── scene/        everything three.js: canvas, environment, lights, director, timeline, effects, parts/
├── services/     locale storage, scene progress and showcase stores, WebGL and device detection, GSAP setup
├── types/        *.type.ts and *.interface.ts, one per file
└── viewmodels/   home, showcase and contact form view models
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

- The company is fictional, and the site says so: years, figures, works, people, partners, licences and press are
  invented but plausible, marked `demo: true` in the data, and covered by the concept-project notice in the footer.
  Licence cards carry a "DEMO" stamp. No real brands, clients or people are named. Contacts are zeros and the
  reserved `.example` domain. Photos are free-licence stock and say they do not show these works.
- Nothing is copied from the reference layouts in `ui-lab/references/research.md`.
- `img2threejs` and `reanimate` are not used.

## Agent skills

Their licences are copied next to them. Two of Emil's skills were left out because they don't apply to a React
web project: `write-swift` and `animate-expo`.
