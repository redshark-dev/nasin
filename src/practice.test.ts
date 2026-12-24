import { describe, expect, test } from 'vitest'
import { audible, buildingRound, changingRound, listeningRound, sentencesOf } from './practice'
import type { Text, Word } from './types'

const learn = (...words: string[]): Word[] => words.map((word) => ({ word, part: '1', meaning: `means ${word}` }))
const says = (...lines: string[]) => lines.map((line) => ({ line, means: `means ${line}` as Text }))
const first = () => 0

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

test('lines with unknown words or names, single words and very long lines are left out', () => {
  const lines = says('mi moku.', 'mi lape.', 'moku', 'jan Ema li moku', 'mi moku e moku e moku e moku')
  expect(audible(lines, ['mi', 'moku', 'jan', 'li', 'e']).map(({ line }) => line)).toEqual(['mi moku.'])
})

test('buildingRound takes 5 sentences, short ones first', () => {
  const steps = ['a b c d', 'a b', 'a b c', 'a b c d e', 'a', 'b'].map((answer) => ({ kind: 'build' as const, title: '', goal: '', answer }))
  expect(buildingRound(steps, first).map(({ answer }) => answer)).toEqual(['a', 'a b', 'a b c', 'a b c d', 'a b c d e'])
})

test('changingRound only takes finished lessons and keeps the right answer among the options', () => {
  const change = (part: string, ...lines: string[]) => ({ part, pieces: lines.map((line) => ({ text: line, line, wrong: ['x', 'y'] })) })
  for (const random of [first, () => 0.5, () => 0.99]) {
    const round = changingRound([change('4', 'mi', 'lukin', 'e sina'), change('3', 'ona', 'li lape'), change('5', 'waso')], ['3', '4'], random)
    expect(round.map(({ title }) => title)).toEqual(['ona li lape', 'mi lukin e sina'])
    for (const { options, line } of round.flatMap(({ pieces }) => pieces)) expect([...options].sort()).toEqual([line, 'x', 'y'].sort())
  }
})

describe('listeningRound', () => {
  const learned = learn('mi', 'moku', 'pona', 'suli', 'lili')
  const sentences = says('mi moku e kili pona', 'mi moku', 'mi suli', 'mi lili pona')

  test('goes from words to lines, short ones first', () => {
    expect(listeningRound(learned, sentences, first).map(({ say }) => say)).toEqual(['mi', 'moku', 'mi moku', 'mi suli', 'mi moku e kili pona'])
  })
  test('is made of words as long as there are too few lines', () => {
    expect(listeningRound(learned, sentences.slice(0, 2), first).map(({ say }) => say)).toEqual(['mi', 'moku', 'pona', 'suli', 'lili'])
  })
  test('is empty when there is nothing to choose from', () => {
    expect(listeningRound(learn('mi', 'moku'), [], first)).toEqual([])
  })
  test('the right answer is marked wherever it lands', () => {
    for (const random of [first, () => 0.5, () => 0.99])
      for (const { say, options, right } of listeningRound(learned, sentences, random)) expect(options[right]).toBe(`means ${say}`)
  })
  test('never offers two answers that read the same in one language', () => {
    const twins: Word[] = [['mi', 'I', 'ich'], ['a', 'see', 'sehen'], ['b', 'see', 'schauen'], ['c', 'look', 'sehen'], ['d', 'go', 'gehen']].map(([word, en, de]) => ({ word: word!, part: '1', meaning: [en!, de!] }))
    const round = listeningRound(twins, [], first)
    expect(round).toHaveLength(5)
    for (const { options } of round) for (const language of [0, 1]) expect(new Set(options.map((option) => (option as Text)[language])).size).toBe(3)
  })
  test('the wrong answers are the most similar lines', () => {
    const [last] = listeningRound([], says('waso li moku e kili', 'mi lape', 'waso li moku e pipi', 'soweli li moku e kili', 'sina suli'), first).slice(-1)
    expect(new Set(last!.options)).toEqual(new Set(['means waso li moku e kili', 'means waso li moku e pipi', 'means soweli li moku e kili']))
  })
})
