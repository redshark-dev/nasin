import { describe, expect, test } from 'vitest'
import { matches, words } from '../../src/order'
import { buildable } from '../../src/practice'
import type { Step, Text } from '../../src/types'
import { pointsOf } from '../../src/writing'
import { sign, tokiPona } from './course'
import { signs } from './signs'
import { secondStrokes, strokes } from './strokes'

const pictures = Object.keys(import.meta.glob('../../src/pictures/*.svg')).map((path) => path.split('/').pop()!.slice(0, -4))
const { parts, sounds } = tokiPona
const forms = tokiPona.forms!
const course = await Promise.all(['0', ...parts.map((part) => part.id)].map(async (id) => ({ id, steps: await tokiPona.load(id) })))
const steps = course.flatMap(({ id, steps }) => steps.map((step, i) => ({ at: `${id}/${i}`, step })))

/** Every string pair in a step, however deep. */
function texts(value: unknown): Text[] {
  if (Array.isArray(value)) return value.length === 2 && value.every((x) => typeof x === 'string') ? [value as unknown as Text] : value.flatMap(texts)
  return typeof value === 'object' && value !== null ? Object.values(value).flatMap(texts) : []
}

const isName = (word: string) => /^\p{Lu}/u.test(word)

/** Toki Pona that the learner has to read in a step. Wrong spellings on purpose are left out. */
function lines(step: Step): string[] {
  switch (step.kind) {
    case 'quiz':
      return [step.front.signs, typeof step.front.word === 'string' ? step.front.word : '', step.say, step.back.signs, step.back.small, ...step.options.flatMap((o) => (typeof o === 'object' && 'sign' in o ? [o.sign] : []))].filter((x) => x !== undefined)
    case 'sounds':
      return step.sounds.map(([, word]) => word)
    case 'match':
      return step.tiles
    case 'build':
      return [step.answer, ...(step.junk ?? []), ...(step.also ?? [])]
    case 'read':
      return [step.line]
    case 'chat':
      return step.messages.map((message) => message.line)
    case 'place':
      return [step.signs]
    case 'change':
      return step.pieces.map(({ line }) => line)
  }
}

test('every word has a sign and a recording', () => {
  const unknown = steps.flatMap(({ at, step }) => lines(step).flatMap(words).filter((word) => !isName(word) && !(word in signs && word in sounds)).map((word) => `${at} ${word}`))
  expect(unknown).toEqual([])
})

test('names only use letters that have a sign', () => {
  const names = steps.flatMap(({ step }) => lines(step).flatMap(words)).filter(isName)
  for (const name of names) expect(sign(name), name).not.toContain(' ')
})

test('every text is there in English and German', () => {
  const empty = steps.flatMap(({ at, step }) => texts(step).filter((text) => !text[0] || !text[1]).map((text) => `${at} ${text}`))
  expect(empty).toEqual([])
})

test('pictures exist', () => {
  for (const part of parts) expect(pictures, part.id).toContain(part.picture)
  for (const { at, step } of steps) {
    const used = step.kind === 'quiz' ? [step.front.picture] : step.kind === 'read' ? [step.picture] : step.kind === 'match' && !step.signs ? step.tiles : []
    for (const picture of used) if (picture) expect(pictures, at).toContain(picture)
  }
})

test('parts are short and in order', () => {
  expect(new Set(parts.map((part) => part.id)).size).toBe(parts.length)
  expect([...new Set(parts.map((part) => part.lesson))]).toEqual(tokiPona.titles.map((_, i) => i + 1))
  for (const { id, steps } of course) {
    expect(steps.length, id).toBeGreaterThan(3)
    expect(steps.filter((step) => step.only !== 'de').length, id).toBeLessThan(11)
  }
})

test('every part in the lesson files is in the list of parts', async () => {
  for (const [path, load] of Object.entries(import.meta.glob<{ default: Step[][] }>('./lessons/*.ts'))) {
    const lesson = Number(/(\d+)\.ts/.exec(path)![1])
    if (lesson) expect(parts.filter((part) => part.lesson === lesson).length, path).toBe((await load()).default.length)
  }
})

test('only words with two signs use the second one', () => {
  for (const { at, step } of steps)
    if (step.kind === 'quiz')
      for (const { signs, form } of [step.front, step.back]) if (form && form !== 'first') expect(forms.words, at).toContain(signs)
  for (const word of forms.words) expect(sign(word, undefined, true)).not.toBe(sign(word))
  expect(sign('moku', undefined, true)).toBe(sign('moku'))
  expect(parts.map((part) => part.id)).toContain(forms.part)
})

describe('steps can be solved', () => {
  test('quiz options differ and one of them is right', () => {
    for (const { at, step } of steps) {
      if (step.kind !== 'quiz') continue
      expect(step.options[step.right], at).toBeDefined()
      for (const language of [0, 1]) {
        const shown = step.options.map((option) => (Array.isArray(option) ? option[language] : JSON.stringify(option)))
        expect(new Set(shown).size, `${at} ${shown}`).toBe(shown.length)
      }
    }
  })

  test('four tiles, every asked word among them, no meaning twice', () => {
    for (const { at, step } of steps) {
      if (step.kind !== 'match') continue
      expect(new Set(step.tiles).size, at).toBe(4)
      for (const word of step.ask) expect(step.tiles, at).toContain(word)
      for (const language of [0, 1]) {
        const goals = Object.values(step.goals ?? {}).map((goal) => goal[language])
        expect(new Set(goals).size, `${at} ${goals}`).toBe(goals.length)
      }
    }
  })

  test('accepted variants can be built and do not end before the answer', () => {
    for (const { at, step } of steps) {
      if (step.kind !== 'build') continue
      const answer = words(step.answer)
      expect(matches(answer, step.answer), at).toBe(true)
      for (const variant of step.also ?? []) {
        const left = [...answer, ...(step.junk ?? [])]
        for (const word of words(variant)) expect(left.splice(left.indexOf(word) >>> 0, 1), `${at} ${variant}`).toEqual([word])
        expect(answer.join(' ').startsWith(`${words(variant).join(' ')} `), `${at} ${variant}`).toBe(false)
      }
    }
  })
})

describe('Toki Pona', async () => {
  const right = steps.flatMap(({ at, step }) =>
    (step.kind === 'quiz' ? [step.front.signs, step.say, step.back.signs, step.back.small] : step.kind === 'build' ? [step.answer, ...(step.also ?? [])] : step.kind === 'match' || step.kind === 'sounds' ? [] : lines(step))
      .filter((line) => line !== undefined)
      .map((line) => ({ at, line })),
  )
  const changed = (await tokiPona.loadChanges!()).map(({ part, pieces }) => ({ at: `change ${part}`, line: pieces.map(({ line }) => line).join(' ') }))
  const clauses = [...right, ...changed].flatMap(({ at, line }) => line.split(/[.!?:]| la\b/).map((clause) => ({ at, clause: words(clause) }))).filter(({ clause }) => clause.length > 1)
  const breaking = (rule: (clause: string[]) => boolean) => clauses.filter(({ clause }) => rule(clause)).map(({ at, clause }) => `${at} ${clause.join(' ')}`)
  const particle = (word?: string) => !word || ['li', 'e', 'pi', 'en', 'la', 'o'].includes(word)

  test('has no li right after mi or sina alone', () => {
    expect(breaking(([first, second]) => (first === 'mi' || first === 'sina') && second === 'li')).toEqual([])
  })

  test('has something after li, e, en and pi, and at least 2 words after pi', () => {
    expect(breaking((clause) => clause.some((word, i) => (['li', 'e', 'en', 'pi'].includes(word) && particle(clause[i + 1])) || (word === 'pi' && particle(clause[i + 2]))))).toEqual([])
  })

  test('has an e only after an action', () => {
    // An action on its own, as in a dictionary.
    const alone = 'waso e soweli'
    expect(breaking((clause) => clause.includes('e') && !/^(mi|sina) (?!e\b)|\b(li|o) .*\be\b/.test(clause.join(' ')) && clause.join(' ') !== alone)).toEqual([])
  })

  test('has names and words that follow its sound rules', () => {
    const all = new Set([...tokiPona.words.map(({ word }) => word), ...clauses.flatMap(({ clause }) => clause).filter(isName)])
    expect([...all].filter((word) => word !== 'n' && !/^(?!.*(?:ji|ti|wo|wu|nn|nm))[jklmnpstw]?[aeiou]n?(?:[jklmnpstw][aeiou]n?)*$/i.test(word))).toEqual([])
  })
})

/** Met in the introduction or in lesson 1 or 2 before a card explains them. */
const met = new Set(['mi', 'moku', 'toki', 'pona', 'olin', 'utala', 'sitelen'])

test('words are introduced before they are needed', () => {
  const known = new Set(met)
  const early: string[] = []
  for (const { at, step } of steps) {
    if (/^[012]\//.test(at)) continue
    if (step.kind === 'quiz') [...words(step.front.signs ?? ''), ...lines(step).flatMap(words)].forEach((word) => known.add(word))
    if (step.kind === 'match' || step.kind === 'build' || step.kind === 'chat')
      for (const word of lines(step).flatMap(words)) if (!isName(word) && !known.has(word)) early.push(`${at} ${word}`)
    if (step.kind === 'read') words(step.line).forEach((word) => known.add(word))
  }
  expect(early).toEqual([])
})

describe('vocabulary', () => {
  test('every word is unique, has a sign, a recording, valid part and both languages', () => {
    const partIds = new Set(parts.map((part) => part.id))
    const seen = new Set<string>()
    for (const entry of tokiPona.words) {
      expect(seen.has(entry.word), entry.word).toBe(false)
      seen.add(entry.word)
      expect(entry.word in signs && entry.word in sounds, entry.word).toBe(true)
      expect(partIds.has(entry.part), `${entry.word} -> ${entry.part}`).toBe(true)
      expect(Array.isArray(entry.meaning) && entry.meaning[0] && entry.meaning[1], entry.word).toBeTruthy()
      if (entry.detail) expect(Array.isArray(entry.detail) && entry.detail[0] && entry.detail[1], entry.word).toBeTruthy()
    }
  })

  test('search words belong to a word and exist in both languages', async () => {
    const known = new Set(tokiPona.words.map((entry) => entry.word))
    for (const [word, text] of Object.entries(await tokiPona.loadFind())) {
      expect(known.has(word), word).toBe(true)
      expect(Array.isArray(text) && text[0] && text[1], word).toBeTruthy()
    }
  })

  test('every word listed in part.learned is in the vocabulary', () => {
    const known = new Set(tokiPona.words.map((entry) => entry.word))
    const missing = parts.flatMap((part) => words(part.learned).filter((word) => !known.has(word)).map((word) => `${part.id} ${word}`))
    expect(missing).toEqual([])
  })
})

test('names for reading practice are met in the part they wait for', () => {
  const missing = tokiPona.names.filter(({ line, part }) => !course.find(({ id }) => id === part)?.steps.some((step) => lines(step).some((text) => words(text).join(' ').includes(line))))
  expect(missing.map(({ line, part }) => `${part} ${line}`)).toEqual([])
})

test('every sign can be written, and its lines stay on the card', () => {
  const signs = [...tokiPona.words.map(({ word }) => [word, strokes[word]] as const), ...tokiPona.forms!.words.map((word) => [`second ${word}`, secondStrokes[word]] as const)]
  for (const [name, lines = []] of signs) {
    expect(lines.length, name).toBeGreaterThan(0)
    for (const line of lines) expect(line, name).toMatch(/^M[-\d MLHVC]+$/)
    for (const point of pointsOf(lines)) for (const value of point) expect(value > -20 && value < 1020, `${name} ${point}`).toBe(true)
  }
})

test('an exercise waits for the parts that hold its sentences', async () => {
  const from = (exercise: string) => tokiPona.practice.find((entry) => entry.exercise === exercise)!.from
  const changing = new Set((await tokiPona.loadChanges!()).map(({ part }) => part))
  // Part 3b alone has too few for a round.
  const later = course.filter(({ id }) => id !== '3b')
  expect(from('build')).toEqual(later.filter(({ steps }) => buildable(steps).length).map(({ id }) => id))
  expect(from('change')).toEqual(later.filter(({ id }) => changing.has(id)).map(({ id }) => id))
})

describe('sentences to transform', async () => {
  const changes = await tokiPona.loadChanges!()
  const index = (id: string) => course.findIndex((part) => part.id === id)

  test('are lines that their part teaches', () => {
    const missing = changes
      .map(({ part, pieces }) => ({ part, line: pieces.map(({ line }) => line).join(' ') }))
      .filter(({ part, line }) => !course[index(part)]?.steps.some((step) => step.kind === 'build' && matches(words(line), step.answer)))
    expect(missing).toEqual([])
  })

  test('only offer different answers with words the learner has met', () => {
    for (const { part, pieces } of changes) {
      const known = new Set([...met, ...course.slice(0, index(part) + 1).flatMap(({ steps }) => steps.flatMap(lines).flatMap(words))])
      for (const { line, wrong } of pieces) {
        expect(new Set([line, ...wrong]).size, line).toBe(3)
        expect(wrong.flatMap(words).filter((word) => !known.has(word)), `${part} ${line}`).toEqual([])
      }
    }
  })
})
