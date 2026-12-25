import { describe, expect, test } from 'vitest'
import { chooseForm, nextPart, openParts, overview, parseState } from './progress'
import type { Part } from './types'

const part = (id: string, lesson: number): Part => ({ id, lesson, title: id, picture: '', learned: '' })
const parts = [part('1', 1), part('2a', 2), part('2b', 2), part('3', 3)]
const statuses = (done: string[], open = false) => overview(parts, done, open).map((tile) => `${tile.status} ${tile.part.id}`)

describe('parseState', () => {
  test('starts fresh without or with broken storage', () => {
    const fresh = parseState(null)
    expect(fresh).toMatchObject({ language: 'en', appearance: 'auto', course: 'toki-pona', open: [], started: false, done: {} })
    for (const raw of ['', '{', 'null', '[]', '7']) expect(parseState(raw)).toEqual(fresh)
  })

  test('keeps what is valid and drops the rest', () => {
    const raw = JSON.stringify({
      language: 'de',
      appearance: 'pink',
      open: 1,
      started: true,
      done: { 'toki-pona': ['1', 2], x: 'y' },
      at: { 'toki-pona': '2a', x: 3 },
      cards: {
        'toki-pona': {
          moku: { level: 2, due: 20811 },
          bad1: { level: -1, due: 10 },
          bad2: { level: 1.5, due: 10 },
          bad3: { level: 0, due: 'soon' },
        },
        broken: 'nope',
      },
    })
    expect(parseState(raw)).toEqual({
      language: 'de',
      appearance: 'auto',
      course: 'toki-pona',
      open: [],
      started: true,
      done: { 'toki-pona': ['1'], x: [] },
      at: { 'toki-pona': '2a' },
      cards: { 'toki-pona': { moku: { level: 2, due: 20811 } }, broken: {} },
      forms: {},
      chats: {},
    })
  })

  test('survives a round trip', () => {
    const state = parseState(JSON.stringify({ language: 'de', appearance: 'dark', course: 'a', open: ['a'], started: true, done: { a: ['1'] }, at: { a: '1' }, cards: { a: { mi: { level: 1, due: 20812 } } } }))
    expect(parseState(JSON.stringify(state))).toEqual(state)
  })
})

test('progress saved by version 0.1.0 survives, stays with Toki Pona and leads on to a new lesson', () => {
  const saved = { language: 'de', appearance: 'dark', open: true, started: true, done: { 'toki-pona': ['1', '2a', '2b'] }, at: { 'toki-pona': '2b' }, cards: { 'toki-pona': { sewi: { level: 3, due: 20826 } } } }
  const state = parseState(JSON.stringify(saved))
  expect(state).toEqual({ ...saved, course: 'toki-pona', open: ['toki-pona'], forms: {}, chats: {} })
  expect(parseState(JSON.stringify({ ...saved, open: false })).open).toEqual([])
  expect(parts[nextPart(parts, state.done['toki-pona']!)]!.id).toBe('3')
})

test('the chosen signs are kept, one choice per word', () => {
  const chosen = chooseForm(chooseForm(['kala'], 'sewi', true), 'sewi', true)
  expect(chosen).toEqual(['kala', 'sewi'])
  expect(parseState(JSON.stringify({ forms: { 'toki-pona': [...chosen, 3], x: 'y' } })).forms).toEqual({ 'toki-pona': chosen, x: [] })
  expect(chooseForm(chosen, 'kala', false)).toEqual(['sewi'])
})

test('parts open one after the other', () => {
  expect(openParts(parts, [], false)).toBe(1)
  expect(openParts(parts, ['1', '2a'], false)).toBe(3)
  expect(openParts(parts, [], true)).toBe(4)
  expect(openParts(parts, ['1', '2a', '2b', '3'], false)).toBe(4)
})

test('a part done out of order leaves the first gap as the next one', () => {
  expect(nextPart(parts, ['1', '2b'])).toBe(1)
  expect(openParts(parts, ['1', '2b'], false)).toBe(2)
})

test('the overview leads to the first part that is left in a lesson', () => {
  expect(statuses([])).toEqual(['now 1', 'locked 2a', 'locked 3'])
  expect(statuses(['1', '2a'])).toEqual(['done 1', 'now 2b', 'locked 3'])
  expect(statuses(['1', '2a', '2b', '3'])).toEqual(['done 1', 'done 2a', 'done 3'])
  expect(statuses(['3'], true)).toEqual(['now 1', 'open 2a', 'done 3'])
})
