import type { Language, Part } from './types'

export type State = {
  language: Language
  appearance: 'auto' | 'light' | 'dark'
  /** Every lesson is open, whatever is done. */
  open: boolean
  /** The first start is over. */
  started: boolean
  done: Record<string, string[]>
  /** The part the home screen shows. */
  at: Record<string, string>
}

const fresh: State = { language: 'en', appearance: 'auto', open: false, started: false, done: {}, at: {} }

const isRecord = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x)

export function parseState(raw: string | null): State {
  let saved: unknown
  try {
    saved = JSON.parse(raw ?? '')
  } catch {
    return fresh
  }
  if (!isRecord(saved)) return fresh
  const { language, appearance, open, started, done, at } = saved
  return {
    language: language === 'de' ? 'de' : 'en',
    appearance: appearance === 'light' || appearance === 'dark' ? appearance : 'auto',
    open: open === true,
    started: started === true,
    done: isRecord(done)
      ? Object.fromEntries(Object.entries(done).map(([course, ids]) => [course, Array.isArray(ids) ? ids.filter((id) => typeof id === 'string') : []]))
      : {},
    at: isRecord(at) ? Object.fromEntries(Object.entries(at).filter((entry): entry is [string, string] => typeof entry[1] === 'string')) : {},
  }
}

/** Index of the first part that is not done; the number of parts once all are. */
export function nextPart(parts: Part[], done: string[]) {
  const i = parts.findIndex((part) => !done.includes(part.id))
  return i < 0 ? parts.length : i
}

/** How many parts, counted from the first, may be started. */
export const openParts = (parts: Part[], done: string[], open: boolean) =>
  open ? parts.length : Math.min(nextPart(parts, done) + 1, parts.length)

export type Tile = { lesson: number; status: 'done' | 'now' | 'open' | 'locked'; part: Part }

export function overview(parts: Part[], done: string[], open: boolean): Tile[] {
  const next = nextPart(parts, done)
  const reachable = openParts(parts, done, open)
  return [...new Set(parts.map((part) => part.lesson))].map((lesson) => {
    const own = parts.filter((part) => part.lesson === lesson)
    const todo = own.find((part) => !done.includes(part.id))
    const part = todo ?? own[0]!
    const status = parts[next]?.lesson === lesson ? 'now' : !todo ? 'done' : parts.indexOf(part) < reachable ? 'open' : 'locked'
    return { lesson, status, part }
  })
}
