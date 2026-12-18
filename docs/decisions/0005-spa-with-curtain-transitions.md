# 0005 · Single-page app with a shared shell and curtain transitions

**Status:** accepted

**Context.** The landing grew into a full site, but the opening screen must play only on a full load, and moving
between pages should feel continuous.

**Decision.** React Router with one layout route. The opening lives in the layout; page changes go through a curtain
(`PageTransitionProvider`) that covers, swaps the route and jumps to the top, then lifts. Links are real `<a href>`
so new-tab clicks and crawlers work. Hosting rewrites every non-asset path to `index.html` (`vercel.json`).

**Consequences.** No server is needed and reloading any route works. The 404 page is rendered by the app, so it is
served with HTTP 200; a server-rendered setup would be needed for a true 404 status.
