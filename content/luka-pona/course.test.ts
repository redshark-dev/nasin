import { expect, test } from 'vitest'
import { lukaPona } from './course'

const pictures = Object.keys(import.meta.glob('../../src/pictures/*.svg')).map((path) => path.split('/').pop()!.slice(0, -4))
const { parts, words, films, stills } = lukaPona
const course = await Promise.all(parts.map(async ({ id }) => ({ id, steps: await lukaPona.load(id) })))
const steps = course.flatMap(({ id, steps }) => steps.map((step, i) => ({ at: `${id}/${i}`, id, step })))

test('every card shows a video that exists, and every video is used', () => {
  const used = steps.map(({ at, step }) => {
    const film = step.kind === 'quiz' ? step.front.film : undefined
    expect(films, at).toHaveProperty([film!])
    return film
  })
  expect(Object.keys(films!).filter((film) => !used.includes(film))).toEqual([])
})

test('every sign has a still, and its first card comes in its part', () => {
  expect(new Set(words.map(({ word }) => word)).size).toBe(words.length)
  for (const { word, part } of words) {
    expect(stills, word).toHaveProperty([word])
    expect(steps.find(({ step }) => step.kind === 'quiz' && step.front.film === word)?.id, word).toBe(part)
  }
})

test('parts keep their names, so that saved progress stays valid', () => {
  expect(parts.slice(0, 7).map(({ id }) => id)).toEqual(['1a', '1b', '1c', '2', '3a', '3b', '3c'])
  expect(new Set(parts.map(({ id }) => id)).size).toBe(parts.length)
  expect(parts.find(({ id }) => id === '10b')).toMatchObject({ lesson: 10, part: 2 })
  expect([...new Set(parts.map(({ lesson }) => lesson))]).toEqual(lukaPona.titles.map((_, i) => i + 1))
})

test('meanings exist and never repeat', () => {
  for (const language of [0, 1]) {
    const meanings = words.map(({ meaning }) => (meaning as readonly string[])[language])
    expect(meanings.filter((meaning, i) => !meaning || meanings.indexOf(meaning) !== i)).toEqual([])
  }
})

test('answers differ, parts are short, pictures exist', () => {
  for (const { at, step } of steps)
    if (step.kind === 'quiz') for (const language of [0, 1]) expect(new Set(step.options.map((option) => (option as readonly string[])[language])).size, at).toBe(2)
  for (const { id, steps } of course) {
    expect(steps.length, id).toBeGreaterThan(3)
    expect(steps.length, id).toBeLessThan(11)
  }
  for (const { picture } of [lukaPona, ...parts]) expect(pictures).toContain(picture)
})
