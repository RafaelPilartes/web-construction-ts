/** Colour themes the content sections fade between as they scroll in. Values are CSS colours. */
export const SECTION_THEMES = {
  cal: { bg: '#f3eee6', ink: '#1f1e1b', soft: '#4a4741', line: 'rgba(31, 30, 27, 0.15)', accent: '#b4532a', panel: 'rgba(227, 211, 188, 0.45)', cta: '#b4532a', ctaInk: '#f3eee6' },
  areia: { bg: '#e6d9c5', ink: '#1f1e1b', soft: '#4a4741', line: 'rgba(31, 30, 27, 0.16)', accent: '#8f3f1f', panel: 'rgba(243, 238, 230, 0.55)', cta: '#b4532a', ctaInk: '#f3eee6' },
  grafite: { bg: '#1d1d1b', ink: '#f3eee6', soft: 'rgba(243, 238, 230, 0.72)', line: 'rgba(243, 238, 230, 0.16)', accent: '#edb45e', panel: 'rgba(243, 238, 230, 0.06)', cta: '#edb45e', ctaInk: '#1f1e1b' },
  laterite: { bg: '#a9492a', ink: '#fbf6ef', soft: 'rgba(251, 246, 239, 0.84)', line: 'rgba(255, 255, 255, 0.24)', accent: '#f6d9a2', panel: 'rgba(255, 255, 255, 0.1)', cta: '#1f1e1b', ctaInk: '#f3eee6' },
} as const

export type SectionTheme = keyof typeof SECTION_THEMES

/** CSS custom properties a theme maps to (used by the text-(--theme-*) utilities). */
export const themeVariables = (theme: SectionTheme): Record<string, string> => {
  const colors = SECTION_THEMES[theme]
  return {
    '--theme-bg': colors.bg,
    '--theme-ink': colors.ink,
    '--theme-soft': colors.soft,
    '--theme-line': colors.line,
    '--theme-accent': colors.accent,
    '--theme-panel': colors.panel,
    '--theme-cta': colors.cta,
    '--theme-cta-ink': colors.ctaInk,
  }
}
