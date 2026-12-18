import { createStore } from './createStore'

/** True once the opening screen has lifted (or was never shown). It only plays on a full page load. */
export const introDoneStore = createStore(false)
