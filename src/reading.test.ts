import { describe, expect, test } from 'vitest'
import { readable, readingRound, sentencesOf, spell } from './reading'
import type { Name, Word } from './types'

const learn = (...words: string[]): Word[] => words.map((word) => ({ word, part: '1', meaning: `means ${word}` }))
const first = () => 0
const ema: Name = { line: 'jan Ema', means: 'Emma', part: '7b' }

describe('spell', () => {
  test('uses the first known word for each letter', () => {
    expect(spell('Ema', ['mi', 'moku', 'awen', 'e'])).toEqual(['e', 'mi', 'awen'])
  })
  test('gives up when a letter has no known word', () => {
    expect(spell('Ema', ['e', 'moku'])).toBeUndefined()
  })
})

test('sentences come from steps that translate the whole line', () => {
  expect(
    sentencesOf([
      { kind: 'build', title: '', goal: 'I eat.', answer: 'mi moku.' },
      { kind: 'read', title: '', line: 'waso li kama.', means: 'A bird came.' },
      { kind: 'match', title: '', tiles: [], ask: [] },
    ]),
  ).toEqual([
    { line: 'mi moku.', means: 'I eat.' },
    { line: 'waso li kama.', means: 'A bird came.' },
  ])
})

test('sentences with an unknown sign and single words are left out', () => {
  const known = ['mi', 'moku', 'jan', 'e', 'awen']
  const lines = ['mi moku.', 'mi lape.', 'moku', 'jan Ema li moku', 'jan Ema', 'jan Nowa'].map((line) => ({ line, means: line }))
  expect(readable(lines, known).map(({ line, spelling }) => [line, spelling])).toEqual([
    ['mi moku.', {}],
    ['jan Ema', { Ema: ['e', 'mi', 'awen'] }],
  ])
})

describe('readingRound', () => {
  const learned = learn('mi', 'moku', 'jan', 'e', 'awen', 'li', 'pona', 'suli', 'lili')
  const sentences = readable(['jan li moku e moku', 'mi moku', 'mi suli', 'mi lili pona'].map((line) => ({ line, means: line })), learned.map(({ word }) => word))
  const kinds = (round: ReturnType<typeof readingRound>) => round.map(({ kind }) => kind)

  test('goes from signs over sentences, short ones first, to a name', () => {
    const round = readingRound(learned, sentences, [ema], ['7b'], first)
    expect(kinds(round)).toEqual(['sign', 'sign', 'sign', 'sign', 'sentence', 'sentence', 'sentence', 'name'])
    expect(round.slice(4, 7).map(({ line }) => line)).toEqual(['mi moku', 'mi suli', 'jan li moku e moku'])
  })
  test('names wait for their lesson', () => {
    expect(kinds(readingRound(learned, [], [ema], [], first))).toEqual(Array(8).fill('sign'))
  })
  test('never repeats a sign and is shorter when few are known', () => {
    const round = readingRound(learn('mi', 'moku'), [], [], [], () => 0.99)
    expect(round.map(({ line }) => line).sort()).toEqual(['mi', 'moku'])
  })
})
