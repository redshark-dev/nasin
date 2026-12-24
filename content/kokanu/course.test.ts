import { expect, test } from 'vitest'
import { words } from '../../src/order'
import type { Step, Text } from '../../src/types'
import { kokanu } from './course'

const pictures = Object.keys(import.meta.glob('../../src/pictures/*.svg')).map((path) => path.split('/').pop()!.slice(0, -4))
const { parts } = kokanu
const course = await Promise.all(parts.map(async ({ id }) => ({ id, steps: await kokanu.load(id) })))
const steps = course.flatMap(({ id, steps }) => steps.map((step, i) => ({ at: `${id}/${i}`, id, step })))
const partOf = new Map(kokanu.words.map(({ word, part }) => [word, part]))

/** Kokanu that is right. Wrong answers may break the rules, not the vocabulary. */
function lines(step: Step): string[] {
  if (step.kind === 'quiz') return [step.front.word, step.back.small, ...step.options].filter((x) => typeof x === 'string')
  if (step.kind === 'match') return step.tiles
  if (step.kind === 'build') return [step.answer, ...(step.junk ?? [])]
  if (step.kind === 'read') return [step.line]
  return []
}

test('every word is explained in this part or an earlier one', () => {
  const order = parts.map(({ id }) => id)
  const early = steps.flatMap(({ at, id, step }) =>
    lines(step).flatMap(words).filter((word) => !(order.indexOf(partOf.get(word) ?? '') >= 0 && order.indexOf(partOf.get(word)!) <= order.indexOf(id))).map((word) => `${at} ${word}`),
  )
  expect(early).toEqual([])
})

test('every word of a part is shown in it', () => {
  for (const { id, steps } of course) {
    const shown = steps.flatMap(lines).flatMap(words)
    for (const { word, part } of kokanu.words) if (part === id) expect(shown, id).toContain(word)
  }
  expect(partOf.size).toBe(kokanu.words.length)
})

test('words only use sounds that Kokanu has', () => {
  // https://en.kokanu.com/guide/pronunciation.html
  for (const word of partOf.keys()) expect(word).toMatch(/^(?!.*(?:ji|wu))(?:[ptkcwljmnsh]?[aieou]n?)+$/)
})

test('parts are short, texts are there in both languages, pictures exist', () => {
  const used = [kokanu.picture, ...parts.map((part) => part.picture), ...kokanu.words.map((entry) => entry.picture), ...steps.map(({ step }) => (step.kind === 'quiz' ? step.back.picture : undefined))]
  for (const picture of used) if (picture) expect(pictures).toContain(picture)
  for (const { id, steps } of course) {
    expect(steps.length, id).toBeGreaterThan(3)
    expect(steps.length, id).toBeLessThan(11)
  }
  const pairs = (value: unknown): Text[] =>
    Array.isArray(value) && value.length === 2 && value.every((x) => typeof x === 'string') ? [value as unknown as Text] : typeof value === 'object' && value !== null ? Object.values(value).flatMap(pairs) : []
  for (const [en, de] of pairs([steps, kokanu.words, parts])) expect(en && de).toBeTruthy()
})

test('answers differ from each other', () => {
  for (const { at, step } of steps) {
    if (step.kind === 'quiz')
      for (const language of [0, 1]) expect(new Set(step.options.map((option) => (Array.isArray(option) ? option[language] : option))).size, at).toBe(2)
    if (step.kind === 'match') expect(new Set(step.tiles).size, at).toBe(4)
  }
})
