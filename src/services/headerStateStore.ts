import { createStore } from './createStore'

export interface HeaderState {
  /** Home only: the build stop being read, for the phone counter. */
  activePhaseIndex: number
  showProgress: boolean
  /** Over the 3D scene the header is a soft gradient; everywhere else a solid bar. */
  solid: boolean
}

export const DEFAULT_HEADER_STATE: HeaderState = { activePhaseIndex: 0, showProgress: false, solid: true }

/** The home page publishes its scroll state here; the shared header reads it. */
export const headerStateStore = createStore<HeaderState>(DEFAULT_HEADER_STATE)
