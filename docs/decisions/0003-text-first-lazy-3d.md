# 0003 · Text first, 3D lazy-loaded

**Status:** accepted

**Context.** The scene chunk is large (about 250 kB gzip) and some devices have no WebGL or ask for reduced motion.

**Decision.** The stops are plain HTML sections. The scene is lazy-loaded behind an error boundary; until it draws,
the stage shows a pre-rendered still framed exactly like the live scene. Without WebGL or with reduced motion, each
stop shows its own still and nothing animates. Phones get a lighter quality tier.

**Consequences.** The page is readable before the 3D arrives and never breaks without it. The stills must be
re-rendered (`npm run capture:stills`) whenever the house or the camera changes.
