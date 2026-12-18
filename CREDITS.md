# Credits and licences

## 3D models

No third-party 3D assets. The house, furniture, trees, palms, street and neighbours are all modelled in code
(`src/scene/parts/`) by this project.

## Lighting and environment (HDRI)

No HDRI file is used. Reflections come from three.js `RoomEnvironment` (MIT), generated at runtime, and the sky is
a gradient dome drawn in code (`src/scene/SceneEnvironment.tsx`).

## Fonts

| Font | Source | Licence |
|---|---|---|
| Archivo (variable) | Omnibus-Type, via `@fontsource-variable/archivo` | SIL Open Font License 1.1 |
| IBM Plex Mono | IBM, via `@fontsource/ibm-plex-mono` | SIL Open Font License 1.1 |

## Libraries

| Library | Licence |
|---|---|
| three | MIT |
| @react-three/fiber, @react-three/drei | MIT |
| GSAP, @gsap/react | GSAP Standard "No Charge" License (free, including commercial use) |
| Lenis | MIT |
| React, Vite, Tailwind CSS | MIT |
| React Router | MIT |
| playwright-core (dev only, for captures) | Apache-2.0 |
| sharp (dev only, for the photo grade) | Apache-2.0 |

## Images

The still images in `public/stills/` and the concept images in `public/works/` are renders of this project’s own scene. The environment map for reflections is three.js’s `RoomEnvironment` (MIT), generated at runtime.

## Photographs (`public/photos/`)

Free photos under the [Unsplash License](https://unsplash.com/license) (free for commercial use, no permission needed). Each one was downloaded through the Unsplash API (so the download is counted) and given the same warm, matte grade by `scripts/process-photos.mjs` (`npm run photos`). The people, places and works they show have nothing to do with Soleira: in the site they illustrate fictional projects. They were chosen to read as Angola or Southern Africa (architecture, light, vegetation, red earth), and none shows an identifiable child. The founder portrait is a placeholder, to be swapped for a real photo (`public/photos/founder-*.webp`).

| File | Photographer | Source |
|---|---|---|
| `founder` | [Dotun S.](https://unsplash.com/@thesaged) | https://unsplash.com/photos/_4X8tCh1uZY |
| `slab-sand` | [Glenov Brankovic](https://unsplash.com/@glenovbrankovic) | https://unsplash.com/photos/k3Xa8xH2TPY |
| `roof-workers` | [David Geneugelijk](https://unsplash.com/@davidgeneugelijk) | https://unsplash.com/photos/d4j5hns6sj8 |
| `tower-crane` | [Billy Freeman](https://unsplash.com/@billyfreeman) | https://unsplash.com/photos/V38rMuljw2Y |
| `rebar-deck` | [Toni Reed](https://unsplash.com/@trfotos) | https://unsplash.com/photos/dSjrv4w1g1Q |
| `road-new` | [Tom Shamberger](https://unsplash.com/@tshamberger) | https://unsplash.com/photos/-KAoVUNv9W0 |
| `road-dirt-plain` | [Carolin Thiergart](https://unsplash.com/@carolinthiergart) | https://unsplash.com/photos/2S-QkjvjfvU |
| `road-paver` | [Tom Shamberger](https://unsplash.com/@tshamberger) | https://unsplash.com/photos/6mxkt0llgQQ |
| `road-lanes` | [Tom Shamberger](https://unsplash.com/@tshamberger) | https://unsplash.com/photos/WRbr71MxE-c |
| `street-crew` | [Ray Donnelly](https://unsplash.com/@raydonpix) | https://unsplash.com/photos/_iBS7wyPLKE |
| `street-roller` | [Michael Evans](https://unsplash.com/@michaeevansphotography) | https://unsplash.com/photos/_P-hKe5H_o4 |
| `street-paving` | [Tom Shamberger](https://unsplash.com/@tshamberger) | https://unsplash.com/photos/4DmYfVEpOXo |
| `street-dirt` | [Melissa Askew](https://unsplash.com/@melissaaskew) | https://unsplash.com/photos/1D6d4KiNTmg |
| `road-dirt-green` | [Alfred Quartey](https://unsplash.com/@aquartey_) | https://unsplash.com/photos/b0XNErgo9OY |
| `pipes-trench` | [Roman Pentin](https://unsplash.com/@romanenko29061983) | https://unsplash.com/photos/T5QT2bmiD4E |
| `pipe-welding` | [Selim Arda Eryilmaz](https://unsplash.com/@selimarda6006) | https://unsplash.com/photos/XYeCKHcZNz8 |
| `pipe-ladder` | [Selim Arda Eryilmaz](https://unsplash.com/@selimarda6006) | https://unsplash.com/photos/Grg6bwZuBMs |
| `concrete-pour` | [Hammilton Ojijo](https://unsplash.com/@ojijohammilton) | https://unsplash.com/photos/8eEkLj8HU_I |
| `site-team` | [Adhitya Sibikumar](https://unsplash.com/@adhitya_2505) | https://unsplash.com/photos/9j0HxsTPBlk |
| `earth-dome` | [E. Diop](https://unsplash.com/@ediop) | https://unsplash.com/photos/wdFwHVkEwy8 |
| `room-before` | [Steffen Lemmerzahl](https://unsplash.com/@steffen_l) | https://unsplash.com/photos/rc3kAwtUkyA |
| `room-works` | [Brett Jordan](https://unsplash.com/@brett_jordan) | https://unsplash.com/photos/KIhrwteNAWg |
| `wall-crack` | [Brina Blum](https://unsplash.com/@brina_blum) | https://unsplash.com/photos/uWoS2-7t1k4 |
| `inspection` | [Glenov Brankovic](https://unsplash.com/@glenovbrankovic) | https://unsplash.com/photos/qpdoTHwqkVc |
| `engineer-plans` | [Wesley Pacífico](https://unsplash.com/@wpacifico) | https://unsplash.com/photos/MThcHX1xBAs |
| `safety-vests` | [Eric Stoynov](https://unsplash.com/@ericstoynov) | https://unsplash.com/photos/EuYrxc_Amkc |
| `market-site` | [Jan Huber](https://unsplash.com/@jan_huber) | https://unsplash.com/photos/kO8f82u73Es |
| `foundation-pit` | [Fons Heijnsbroek](https://unsplash.com/@fonsheijnsbroek_amsterdam_photos) | https://unsplash.com/photos/4xLxkDeiJC0 |
| `villa-white` | [Mark Owen Wilkinson Hughes](https://unsplash.com/@markowihu) | https://unsplash.com/photos/EPbQ9ghtQks |
| `villas-tree` | [Lukas Tennie](https://unsplash.com/@luk10) | https://unsplash.com/photos/d6DtdiBxBVc |
| `road-truck-curve` | [Tom Shamberger](https://unsplash.com/@tshamberger) | https://unsplash.com/photos/wVb74uyGWlk |
| `road-seal` | [Tom Shamberger](https://unsplash.com/@tshamberger) | https://unsplash.com/photos/0HtMQTjbCdw |
| `house-brick` | [Divaris Shirichena](https://unsplash.com/@divaris) | https://unsplash.com/photos/UQBm9-Fj0nA |
| `apartments-luanda` | [Hermenegildo Sebastião](https://unsplash.com/@legrandpapa) | https://unsplash.com/photos/glhVDncQmhE |
| `water-tanks` | [Nicolaas Swart](https://unsplash.com/@njs_rsa) | https://unsplash.com/photos/9vM2KHXwzlA |
| `water-tower` | [Karabo Mdluli](https://unsplash.com/@kxrabo) | https://unsplash.com/photos/9h4nXXCCF-k |

## Map

The outline of Angola in `src/constants/angolaMap.constant.ts` comes from [Natural Earth](https://www.naturalearthdata.com/)
1:50m admin-0 countries (public domain), projected and simplified for this project. Province capitals and their
coordinates are public geography. The illustration around it (hatching, compass, scale bar, pins) is drawn here.

## Drawings and logos

The service icons, process drawings, the plot cross-section and the partner logos are drawn in code for this
project. The partner companies are fictional; none of the logos belongs to a real brand.

## Licence

The code and the drawings made in code are under the MIT licence ([LICENSE](LICENSE)). The photographs keep the
Unsplash License, the fonts the SIL Open Font License 1.1, and the agent skills their own MIT licences.
