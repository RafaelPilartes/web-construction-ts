import { useSyncExternalStore } from 'react'

/** A tiny external store: shared state outside React's tree, read with useStore(). */
export const createStore = <T,>(initial: T) => {
  let state = initial
  const listeners = new Set<() => void>()
  return {
    get: () => state,
    set: (next: T) => {
      if (Object.is(next, state)) return
      state = next
      listeners.forEach((listener) => listener())
    },
    subscribe: (listener: () => void) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
  }
}

export const useStore = <T,>(store: ReturnType<typeof createStore<T>>): T => useSyncExternalStore(store.subscribe, store.get, store.get)
