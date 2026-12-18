# 0006 · Measure scroll from the DOM for pieces below pinned sections

**Status:** accepted

**Context.** The home page pins sections (the works strip). ScrollTrigger computes start positions in creation order,
and child components are created before the page-level pins, so their triggers ended up offset by the pin length.

**Decision.** Pieces below or between pins (the process line, the scroll bands, counters, the before/after hint)
read their position with `getBoundingClientRect` on scroll or use an IntersectionObserver. Page-level effects that
own the pins keep ScrollTrigger.

**Consequences.** These pieces can never drift when a pin changes length. Each one carries a few lines of its own
scroll handling (throttled with requestAnimationFrame) instead of a one-line ScrollTrigger.
