import type { Deck } from './cards'
import type { Language, Part } from './types'

export type State = {
  language: Language
  appearance: 'auto' | 'light' | 'dark'
  /** The language being learned. */
  course: string
  /** Courses whose lessons are all open, whatever is done. */
  open: string[]
  /** The first start is over. */
  started: boolean
  done: Record<string, string[]>
  /** The part the home screen shows. */
  at: Record<string, string>
  /** Flashcard schedule per learned language. */
  cards: Record<string, Deck>
}

const fresh: State = { language: 'en', appearance: 'auto', course: 'toki-pona', open: [], started: false, done: {}, at: {}, cards: {} }

const isRecord = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x)

export function parseState(raw: string | null): State {
  let saved: unknown
  try {
    saved = JSON.parse(raw ?? '')
  } catch {
    return fresh
  }
  if (!isRecord(saved)) return fresh
  const { language, appearance, course, open, started, done, at, cards } = saved
  return {
    language: language === 'de' ? 'de' : 'en',
    appearance: appearance === 'light' || appearance === 'dark' ? appearance : 'auto',
    course: typeof course === 'string' ? course : 'toki-pona',
    // Version 0.1.0 had one course and saved true or false.
    open: open === true ? ['toki-pona'] : Array.isArray(open) ? open.filter((id) => typeof id === 'string') : [],
    started: started === true,
    done: isRecord(done)
      ? Object.fromEntries(Object.entries(done).map(([course, ids]) => [course, Array.isArray(ids) ? ids.filter((id) => typeof id === 'string') : []]))
      : {},
    at: isRecord(at) ? Object.fromEntries(Object.entries(at).filter((entry): entry is [string, string] => typeof entry[1] === 'string')) : {},
    cards: isRecord(cards)
      ? Object.fromEntries(
          Object.entries(cards).map(([course, deck]) => [
            course,
            isRecord(deck)
              ? Object.fromEntries(
                  Object.entries(deck).flatMap(([word, card]) =>
                    isRecord(card) && typeof card.level === 'number' && Number.isInteger(card.level) && card.level >= 0 && typeof card.due === 'number' && Number.isInteger(card.due)
                      ? [[word, { level: card.level, due: card.due }]]
                      : [],
                  ),
                )
              : {},
          ]),
        )
      : {},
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
