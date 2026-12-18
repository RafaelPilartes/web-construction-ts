import type { RefObject } from 'react'
import { SECTION_THEMES, themeVariables, type SectionTheme } from '../constants/sectionThemes.constant'
import { Flip, gsap, ScrollTrigger, useGSAP } from '../services/gsapSetup'

/**
 * Motion for the content sections, created in page order so ScrollTrigger refreshes top to bottom:
 * 1. each [data-theme] section fades the page background and ink to its theme as it arrives;
 * 2. the house cover flies from the process section into the works strip (GSAP Flip, swapped by data-flip-id);
 * 3. the works strip is pinned and slides sideways with the scroll, images drifting inside their frames.
 * With reduced motion each section keeps its own colours and nothing moves.
 */
export const useContentMotion = (containerRef: RefObject<HTMLElement | null>, animated: boolean, reducedMotion: boolean): void => {
  useGSAP(
    () => {
      const container = containerRef.current
      if (!container) return
      const sections = gsap.utils.toArray<HTMLElement>('[data-theme]', container)
      const applyTheme = (theme: SectionTheme) =>
        gsap.to(container, { ...themeVariables(theme), duration: 0.7, ease: 'power2.out', overwrite: 'auto' })

      gsap.set(container, themeVariables((sections[0]?.dataset.theme as SectionTheme) ?? 'cal'))

      // Reduced motion: no whole-page colour flips while scrolling. Each section simply wears its own theme.
      if (reducedMotion) {
        sections.forEach((section) => {
          const theme = section.dataset.theme as SectionTheme
          if (!(theme in SECTION_THEMES)) return
          gsap.set(section, { ...themeVariables(theme), backgroundColor: SECTION_THEMES[theme].bg, color: SECTION_THEMES[theme].ink })
        })
        return
      }

      sections.forEach((section, index) => {
        const theme = section.dataset.theme as SectionTheme
        const previous = (sections[index - 1]?.dataset.theme as SectionTheme | undefined) ?? theme
        if (!(theme in SECTION_THEMES)) return
        ScrollTrigger.create({
          trigger: section,
          start: 'top 55%',
          onEnter: () => applyTheme(theme),
          onLeaveBack: () => applyTheme(previous),
        })

        if (!animated || reducedMotion) return

        if (section.dataset.flipTarget !== undefined) {
          const source = container.querySelector<HTMLElement>('[data-flip-id="house-cover"][data-flip-role="source"]')
          const target = section.querySelector<HTMLElement>('[data-flip-id="house-cover"][data-flip-role="target"]')
          if (source && target) {
            gsap.set(target, { autoAlpha: 0 })
            const swap = (from: HTMLElement, to: HTMLElement) => {
              const state = Flip.getState(from)
              gsap.set(from, { autoAlpha: 0 })
              gsap.set(to, { autoAlpha: 1 })
              Flip.from(state, { targets: to, duration: 0.95, ease: 'expo.inOut', scale: true, zIndex: 40 })
            }
            ScrollTrigger.create({
              trigger: section,
              start: 'top 62%',
              onEnter: () => swap(source, target),
              onLeaveBack: () => swap(target, source),
            })
          }
        }

        const track = section.querySelector<HTMLElement>('[data-strip-track]')
        if (track) {
          const distance = () => Math.max(0, track.scrollWidth - window.innerWidth)
          const slide = gsap.to(track, {
            x: () => -distance(),
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              pin: true,
              start: 'top top',
              end: () => `+=${distance()}`,
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          })
          const progress = section.querySelector<HTMLElement>('[data-strip-progress]')
          if (progress) {
            gsap.fromTo(progress, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: section, start: 'top top', end: () => `+=${distance()}`, scrub: true } })
          }
          gsap.utils.toArray<HTMLElement>('[data-strip-parallax]', section).forEach((image) => {
            gsap.fromTo(
              image,
              { xPercent: -5 },
              {
                xPercent: 5,
                ease: 'none',
                scrollTrigger: { trigger: image, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true },
              },
            )
          })
        }
      })
    },
    { scope: containerRef, dependencies: [animated, reducedMotion], revertOnUpdate: true },
  )
}
