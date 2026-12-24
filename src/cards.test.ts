import { describe, expect, test } from 'vitest'
import { dueWords, INTERVALS, isDue, isReverse, learnedWords, nextDueIn, pickRound, reviewCard, ROUND, seedPart, today, type Deck } from './cards'
import type { Word } from './types'

const w = (word: string, part: string): Word => ({ word, part, meaning: [word, word] })
const vocab = [w('mi', '2'), w('moku', '2'), w('soweli', '3a'), w('waso', '3a'), w('pipi', '3a'), w('kasi', '3a')]

describe('reviewCard', () => {
  test('grows breaks through 1, 3, 7, 16, 35 days and caps at 35', () => {
    let day = 100
    let card = undefined as ReturnType<typeof reviewCard> | undefined
    const gaps: number[] = []
    for (let i = 0; i < INTERVALS.length + 2; i++) {
      card = reviewCard(card, true, day)
      gaps.push(card.due - day)
      day = card.due
    }
    expect(gaps).toEqual([1, 3, 7, 16, 35, 35, 35])
  })

  test('forgetting resets to level 0, due today while in round and tomorrow once answered', () => {
    const failed = reviewCard({ level: 3, due: 100 }, false, 100)
    expect(failed).toEqual({ level: 0, due: 100 })
    const recovered = reviewCard(failed, true, 100, true)
    expect(recovered).toEqual({ level: 0, due: 101 })
    expect(isReverse(recovered)).toBe(false)
  })

  test('early voluntary review keeps the schedule on yes, resets on no', () => {
    const future = { level: 2, due: 110 }
    expect(reviewCard(future, true, 100)).toEqual(future)
    expect(reviewCard(future, false, 100)).toEqual({ level: 0, due: 100 })
  })
})

test('direction starts forward and alternates once known', () => {
  expect(isReverse(undefined)).toBe(false)
  expect(isReverse({ level: 0, due: 100 })).toBe(false)
  expect(isReverse({ level: 1, due: 101 })).toBe(true)
  expect(isReverse({ level: 2, due: 104 })).toBe(false)
  expect(isReverse({ level: 3, due: 111 })).toBe(true)
})

test('only words from finished parts appear', () => {
  expect(learnedWords(vocab, []).map((x) => x.word)).toEqual([])
  expect(learnedWords(vocab, ['2']).map((x) => x.word)).toEqual(['mi', 'moku'])
  expect(learnedWords(vocab, ['2', '3a']).map((x) => x.word)).toEqual(['mi', 'moku', 'soweli', 'waso', 'pipi', 'kasi'])
})

test('seedPart schedules new words for tomorrow and leaves existing cards alone', () => {
  const deck: Deck = { mi: { level: 2, due: 107 } }
  const next = seedPart(deck, vocab, '2', 100)
  expect(next).toEqual({ mi: { level: 2, due: 107 }, moku: { level: 0, due: 101 } })
  expect(seedPart(next, vocab, '2', 100)).toBe(next)
})

describe('dueWords and pickRound', () => {
  test('orders overdue words first and caps rounds at 10', () => {
    const many = Array.from({ length: 15 }, (_, i) => w(`w${i}`, '2'))
    const deck: Deck = {
      w0: { level: 0, due: 100 },
      w1: { level: 1, due: 95 },
      w2: { level: 0, due: 98 },
      w3: { level: 2, due: 105 },
    }
    const due = dueWords(many, ['2'], deck, 100)
    expect(due.slice(0, 3).map((x) => x.word)).toEqual(['w1', 'w2', 'w0'])
    expect(due.some((x) => x.word === 'w3')).toBe(false)
    expect(pickRound(many, ['2'], deck, 100)).toHaveLength(ROUND)
  })

  test('picks soonest words when nothing is due yet', () => {
    const deck: Deck = {
      mi: { level: 2, due: 107 },
      moku: { level: 1, due: 102 },
    }
    expect(dueWords(vocab, ['2'], deck, 100)).toEqual([])
    expect(pickRound(vocab, ['2'], deck, 100).map((x) => x.word)).toEqual(['moku', 'mi'])
  })

  test('words without a saved card count as due immediately', () => {
    expect(isDue(undefined, 100)).toBe(true)
    expect(dueWords(vocab, ['2'], {}, 100).map((x) => x.word)).toEqual(['mi', 'moku'])
  })
})

test('nextDueIn reports days until the next review', () => {
  expect(nextDueIn(vocab, [], {}, 100)).toBeUndefined()
  expect(nextDueIn(vocab, ['2'], {}, 100)).toBe(0)
  expect(nextDueIn(vocab, ['2'], { mi: { level: 1, due: 101 }, moku: { level: 2, due: 105 } }, 100)).toBe(1)
  expect(nextDueIn(vocab, ['2'], { mi: { level: 2, due: 104 }, moku: { level: 3, due: 109 } }, 100)).toBe(4)
})

test('today returns the same day for morning and evening locally', () => {
  const morning = today(new Date(2026, 11, 24, 0, 5))
  const evening = today(new Date(2026, 11, 24, 23, 55))
  const next = today(new Date(2026, 11, 25, 0, 5))
  expect(morning).toBe(evening)
  expect(next - morning).toBe(1)
})
