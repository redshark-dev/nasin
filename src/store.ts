import { startTransition, useEffect, useState, useSyncExternalStore } from 'react'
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

/** The course that was chosen when the app started. */
export const firstCourse = state.course

function set(next: State) {
  state = next
  listeners.forEach((listener) => listener())
}

export function update(change: Partial<State>) {
  const next = { ...state, ...change }
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // Private windows may refuse storage. The app then works until it is closed.
  }
  set(next)
}

// Another tab has saved. Without this, the next change here would undo its progress.
addEventListener('storage', ({ key, newValue }) => {
  if (key === KEY) set(parseState(newValue))
})

export const useStore = () => useSyncExternalStore(subscribe, () => state)

const route = () => location.hash.slice(2)

/** The old screen stays until the new one has loaded. */
export function useRoute() {
  const [current, setCurrent] = useState(route)
  useEffect(() => {
    const onRoute = () => startTransition(() => setCurrent(route()))
    addEventListener('hashchange', onRoute)
    return () => removeEventListener('hashchange', onRoute)
  }, [])
  return current
}

/** Steps of a lesson replace each other, so the back button of the device leaves the lesson. */
export const replaceRoute = (to: string) => location.replace(`#/${to}`)
