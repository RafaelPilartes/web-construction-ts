# Architecture

Soleira is a static single-page app (Vite + React 19 + TypeScript). There is no backend: every page is rendered in
the browser from typed content files, and the quote form never sends anything.

## Layers

```
src/
├── content/        What the company says: services, works, company, people, provinces, page photos.
│                   Typed by src/types/content/. Every visible string is { pt, en }; invented records carry demo: true.
├── locales/        Interface text (labels, headings, buttons) in pt.ts / en.ts, plus pages.pt.ts / pages.en.ts.
├── constants/      Routes, phases, house and site layout, camera keyframes, orbit limits, colours, Angola outline.
├── types/          *.type.ts and *.interface.ts, one per file.
├── services/       Small framework-free modules: GSAP setup, smooth-scroll handle, stores (createStore),
│                   scene loading milestones, device tier and WebGL detection, capture mode.
├── hooks/          React glue: locale, reveals, page motion, scroll drivers, orbit controls, media queries.
├── viewmodels/     Page logic with no markup: home (scroll + scene state), showcase, contact form.
├── components/     UI. layout/ (shell, header, footer, page transitions), home/, about/, contact/, projects/,
│                   ui/ (shared blocks: Photo, CornerTab, PageHero, ProjectCard, BeforeAfter, AngolaMap…).
├── pages/          One component per route, plus CapturePage (scene-only views for image captures).
└── scene/          Everything three.js: canvas, environment, lights, director, timeline, effects, parts/.
```

The dependency direction is top-down: `pages → components → hooks/viewmodels → services → constants/types`.
`content/` is read by components and view models only; it imports nothing from the UI. Swapping the company means
editing `content/` and `public/photos/`, not components.

## Routing and the shell

`App` mounts `BrowserRouter` with one layout route (`components/layout/SiteLayout.tsx`) around every page.

- **Opening screen** (`IntroOverlay`) lives in the layout, so it plays once per full page load and never on in-site
  navigation. On `/` it follows the real 3D loading milestones; on any other page it only draws the logo.
- **Page transitions** (`PageTransitionProvider` + `TransitionLink`): a click covers the screen with a curtain, the
  route changes and the page jumps to the top while hidden, then the curtain lifts. Back/forward and reduced motion
  skip the curtain. Modified clicks (new tab) keep the browser default because links are real `<a href>`.
- **Header** reads the home page's scroll state from `headerStateStore` (stop counter, solid bar) and, on every scroll
  frame, what lies under it, to turn dark over dark sections.
- **Smooth scrolling**: the home page owns its Lenis instance (tied to the 3D); other pages get one from the layout.
- **Hosting**: `vercel.json` rewrites every non-asset path to `index.html`, so reloading `/obras/…` works. Unknown paths
  render `NotFoundPage` inside the app.

## The 3D scene (home page)

```
scroll ──► useSceneScrollDriver ──► sceneProgressService (one number, 0 → 5)
                                              │
                    SceneDirector (useFrame) ◄┘
                      ├─ seeks the paused GSAP timeline (buildConstructionTimeline) → parts appear, rise, open
                      ├─ blends camera keyframes (constants/cameraKeyframes) per layout (desktop / mobile)
                      └─ after stop 6, useShowcaseScroll hands the camera to the orbit ("A tua casa")
```

- **Text first.** The six stops are plain HTML sections. `ConstructionScene` is lazy-loaded; until it draws, the stage
  shows a still of stop 1 framed like the live scene. An error boundary keeps the still if WebGL fails.
- **One timeline.** `buildConstructionTimeline` is a single paused GSAP timeline over named parts. One time unit is one
  stop-to-stop transition; transitions play inside each unit so the model holds still while text is read.
- **No re-renders per frame.** Progress lives in a plain module (`sceneProgressService`); `SceneDirector` reads it in
  `useFrame` and mutates three.js objects directly (the react-three-fiber pattern; lint allows it in `src/scene/**`).
- **"A tua casa".** `useOrbitControls` (drag, pinch, keys, buttons, clamped angles); options write to `showcaseStore`
  and `ShowcaseEffects` eases facade colour, night lighting and the exploded view.
- **Rendering pauses** once opaque content covers the scene.
- **Device tiers.** `deviceTierService` picks `low` on small, touch or ≤ 4-core devices: smaller shadow map, fewer
  casters, half the neighbours, low-poly vegetation, DPR capped at 1.5.
- **Reduced motion / no WebGL**: no canvas, no Lenis, no scroll animation; each stop shows a pre-rendered still.

The house is modelled in code in `src/scene/parts/` (structure, envelope, interiors, outdoors, setting), sized from
`constants/houseLayout.constant.ts`. Reflections use three.js `RoomEnvironment`, generated at runtime (no HDRI file).

## Content sections and motion

- Section colours fade between themes as sections arrive (`useContentMotion`); inner pages use static `.theme-*` classes.
- Entrances (`[data-reveal]`) are CSS transitions toggled once by an IntersectionObserver; titles (`[data-split]`)
  rise line by line with GSAP SplitText.
- Pieces that sit below pinned sections (process line, scroll bands, counters, before/after hint) read their position
  from the DOM or an IntersectionObserver instead of a ScrollTrigger, so pins created later can never shift them.
- The works showroom animates a registered CSS colour property (`--showroom-bg`) so the ground and the corner cut
  into the photo change colour together.

All motion is switched off or reduced by `prefers-reduced-motion`.

## Scripts

`scripts/` holds the capture and check scripts (Playwright with the installed Chrome) and the photo pipeline
(`process-photos.mjs` downloads and grades the photos listed in `photo-sources.json`).
