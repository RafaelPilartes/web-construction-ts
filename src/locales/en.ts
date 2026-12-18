import { pagesEn } from './pages.en'
import type { SiteCopy } from '../types/siteCopy.interface'

export const en: SiteCopy = {
  meta: {
    title: 'Soleira · Building, stage by stage',
    description: 'Soleira, a fictional builder: from setting out the plot to a finished living room, stage by stage.',
  },
  header: {
    homeLabel: 'Soleira, back to top',
    languageLabel: 'Language',
    skipToContent: 'Skip the animation and go to services',
  },
  intro: {
    eyebrow: 'Soleira · building and civil works',
  },
  phases: {
    terrain: {
      kicker: 'The plot',
      title: 'A house starts with marks on the ground.',
      body: 'Before the first bag of cement, the plot is cleared and levelled. Then stakes and taut string draw the exact outline of the house on the ground, so every wall goes up in the right place.',
      stillAlt: 'Model of the empty plot by the street, with stakes and string marking out the house.',
    },
    foundation: {
      kicker: 'Foundation and slab',
      title: 'What you never see is what holds it up.',
      body: 'Trenches are dug, the steel is tied and the foundation is poured. The slab goes on top: a flat, solid base set a little above the ground to keep the house clear of damp and rainwater.',
      stillAlt: 'The concrete foundation and slab of the house and garage in place on the plot.',
    },
    structure: {
      kicker: 'Columns and beams',
      title: 'The skeleton comes first.',
      body: 'Columns rise at the corners and wherever the load is highest, beams tie them together and the first-floor slab is poured. This reinforced-concrete frame carries the weight of the house down to the foundation.',
      stillAlt: 'Two-storey concrete frame: columns, beams and the first-floor slab with the entrance canopy.',
    },
    walls: {
      kicker: 'Walls and windows',
      title: 'The house gets a face.',
      body: 'Walls go up between the columns, leaving the openings. The large glazing faces the garden, windows on opposite sides let air flow through, and the timber screen filters the afternoon sun.',
      stillAlt: 'Walls of both storeys in place, with the glazing, front door, garage door and timber screen.',
    },
    roof: {
      kicker: 'Roof and outdoors',
      title: 'The roof closes the house.',
      body: 'The roof slab and parapet close the house from above. Then come the boundary wall and gates, the garden and the pool. The build is finished.',
      stillAlt: 'The finished house with its garden, pool, boundary wall and gate in the late-afternoon light.',
    },
    interior: {
      kicker: 'Inside',
      title: 'Come in. The living room is ready.',
      body: 'The front door opens onto the living room, with the afternoon sun coming through the side window and the garden on the other side of the glass. This is where the build ends and the house starts being lived in.',
      stillAlt: 'View of the living room from the front door: sofa, round table, rug, floor lamp and glazing onto the garden.',
    },
  },
  rail: {
    label: 'Build stages',
    phaseOf: 'of',
  },
  scene: {
    loading: 'Setting up the model…',
    progress: '3D model loading',
  },
  showcase: {
    kicker: 'Interactive model',
    title: 'Your home',
    intro: 'The same house, now yours to explore. Change the colour of the facade, see it at night or lift the floors apart to look inside.',
    hint: 'Drag to turn the house',
    hintTouch: 'Swipe sideways to turn the house',
    modelLabel: '3D model of the house. Use the arrow keys to turn it and + and − to zoom.',
    keyboardHint: 'Arrows to turn · + and − to zoom',
    facadeLabel: 'Facade',
    finishes: { cal: 'Lime', laterite: 'Laterite', betao: 'Concrete' },
    lightLabel: 'Light',
    day: 'Late afternoon',
    night: 'Night',
    viewLabel: 'View',
    assembled: 'Assembled',
    exploded: 'By floor',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    reset: 'Reset view',
    staticNote: 'Reduced motion: the house is shown as still images that change with the options.',
    stillAlt: 'The finished house seen from the front and side, with the chosen facade, light and view.',
  },
  works: {
    coverAlt: 'The finished house from the model, with garden, pool and boundary wall, in the late-afternoon light.',
  },
  pages: pagesEn,
}
