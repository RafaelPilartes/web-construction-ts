# 0002 · One paused timeline, scrubbed by scroll

**Status:** accepted

**Context.** Six stops, each with several parts moving, must stay in sync with the camera and be reversible when the
reader scrolls back up.

**Decision.** Build a single paused GSAP timeline (`buildConstructionTimeline`) where one time unit is one stop. Scroll
writes one progress number to a plain module; `SceneDirector` seeks the timeline and blends the camera in `useFrame`.

**Consequences.** Scrolling backwards just works, there is no React re-render per frame, and timing lives in one place.
Transitions play inside each unit, so the model holds still while a text block is read. The scene code mutates
three.js objects directly, which is allowed by lint only inside `src/scene/**`.
