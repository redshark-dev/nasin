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

/** For work that ends later than the screen was drawn. */
export const current = () => state

export const useStore = () => useSyncExternalStore(subscribe, () => state)

const routeOf = (hash: string) => hash.slice(2)
const route = () => routeOf(location.hash)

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

/** The last visit of a page behind the current one. */
export const visitBefore = <T extends { url: string | null }>(entries: T[], here: number, to: string) => entries.slice(0, here).findLast(({ url }) => url && routeOf(new URL(url).hash) === to)

/** Goes back to a page that is still in the history. Opening it once more would send the back button of the phone in circles. */
export function goBack(to: string) {
  const { navigation } = window as { navigation?: Navigation }
  const visit = navigation?.currentEntry && visitBefore(navigation.entries(), navigation.currentEntry.index, to)
  if (visit) navigation.traverseTo(visit.key)
  return !!visit
}
