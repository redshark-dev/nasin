import { useSyncExternalStore } from 'react'
import { parseState, type State } from './progress'

const KEY = 'nasin'
const listeners = new Set<() => void>()
const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

const read = () => {
  try {
    return localStorage.getItem(KEY)
  } catch {
    return null
  }
}
let state = parseState(read())

export function update(change: Partial<State>) {
  state = { ...state, ...change }
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // Private windows may refuse storage. The app then works until it is closed.
  }
  listeners.forEach((listener) => listener())
}

export const useStore = () => useSyncExternalStore(subscribe, () => state)

const route = () => location.hash.slice(2)
const onRoute = (listener: () => void) => {
  addEventListener('hashchange', listener)
  return () => removeEventListener('hashchange', listener)
}
export const useRoute = () => useSyncExternalStore(onRoute, route)

/** Steps of a lesson replace each other, so the back button of the device leaves the lesson. */
export const replaceRoute = (to: string) => location.replace(`#/${to}`)
