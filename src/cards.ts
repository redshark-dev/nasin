import type { Word } from './types'

export type Card = {
  /** How many times in a row the word was known. Controls the break and card direction. */
  level: number
  /** Local calendar day when the word is due again. */
  due: number
}

export type Deck = Record<string, Card>

export const INTERVALS = [1, 3, 7, 16, 35] as const
export const ROUND = 10

const DAY = 86_400_000

/** Local calendar day as an integer, so “tomorrow” starts at local midnight. */
export const today = (now = new Date()) => Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / DAY)

export function learnedWords(words: Word[], done: string[]) {
  const finished = new Set(done)
  return words.filter((entry) => finished.has(entry.part))
}

export const isDue = (card: Card | undefined, day: number) => !card || card.due <= day

/** First time (or after forgetting): learned language first. Once known, alternates both directions. */
export const isReverse = (card: Card | undefined) => !!card && card.level % 2 === 1

/** Schedules words from a newly finished part for tomorrow, without touching words already in the deck. */
export function seedPart(deck: Deck, words: Word[], partId: string, day: number): Deck {
  let next: Deck | undefined
  for (const entry of words) {
    if (entry.part !== partId || entry.word in deck) continue
    next ??= { ...deck }
    next[entry.word] = { level: 0, due: day + INTERVALS[0] }
  }
  return next ?? deck
}

const byUrgency = (deck: Deck, day: number) => (a: Word, b: Word) => {
  const ca = deck[a.word]
  const cb = deck[b.word]
  return (ca?.due ?? day) - (cb?.due ?? day) || (ca?.level ?? 0) - (cb?.level ?? 0)
}

export function dueWords(words: Word[], done: string[], deck: Deck, day: number) {
  return learnedWords(words, done)
    .filter((entry) => isDue(deck[entry.word], day))
    .sort(byUrgency(deck, day))
}

/** Up to 10 due words, or the 10 soonest words when practicing early. */
export function pickRound(words: Word[], done: string[], deck: Deck, day: number) {
  const due = dueWords(words, done, deck, day)
  if (due.length) return due.slice(0, ROUND)
  return learnedWords(words, done).sort(byUrgency(deck, day)).slice(0, ROUND)
}

/**
 * Updates one card after an answer.
 * Forgotten words stay due today and, once answered in the same round (`missed`), come back tomorrow at level 0.
 * Voluntary early reviews do not inflate the interval, but still reset on a miss.
 */
export function reviewCard(card: Card | undefined, knew: boolean, day: number, missed = false): Card {
  if (!knew) return { level: 0, due: day }
  if (missed) return { level: 0, due: day + INTERVALS[0] }
  if (card && card.due > day) return card
  const level = card?.level ?? 0
  const days = INTERVALS[Math.min(level, INTERVALS.length - 1)]!
  return { level: level + 1, due: day + days }
}

/** Days until the next learned word is due (0 when due now, undefined when none are learned). */
export function nextDueIn(words: Word[], done: string[], deck: Deck, day: number): number | undefined {
  const learned = learnedWords(words, done)
  if (!learned.length) return undefined
  let soonest = Infinity
  for (const entry of learned) soonest = Math.min(soonest, deck[entry.word]?.due ?? day)
  return Math.max(0, soonest - day)
}
