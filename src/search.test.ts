import { expect, test } from 'vitest'
import { tokiPona } from '../content/toki-pona/course'
import { rest, search, type Findable } from './search'
import type { Language } from './types'

const list: Findable[] = [
  { word: 'moku', part: '2', meaning: ['food', 'Essen'], detail: ['to eat, to drink', 'essen, trinken'] },
  { word: 'mu', part: '28b', meaning: ['moo!', 'muh!'] },
  { word: 'pi', part: '22a', meaning: ['it groups words', 'es gruppiert Wörter'], detail: ['the words after pi', 'was zusammen gehört'] },
  { word: 'pona', part: '2', meaning: ['good', 'gut'], find: ['beautiful', 'schön'] },
  { word: 'suli', part: '4a', meaning: ['big', 'groß'] },
  { word: 'tawa', part: '8a', meaning: ['towards', 'zu, nach'], find: ['to go', 'gehen'] },
]
const found = (query: string, language: Language = 'de') => search(list, query, language).map(({ entry }) => entry.word)

test('finds a word from both sides and from its search words', () => {
  expect(found('pona')).toEqual(['pona'])
  expect(found('gut')).toEqual(['pona'])
  expect(found('schön')).toEqual(['pona'])
  expect(found('beautiful', 'en')).toEqual(['pona'])
  expect(found('beautiful')).toEqual([])
})

test('ignores case, accents, ß and spaces around', () => {
  for (const query of ['GROß', 'gross', ' Groß ', 'GROSS']) expect(found(query), query).toEqual(['suli'])
  expect(found('schon')).toEqual(['pona'])
})

test('an exact match comes before a beginning, a meaning before a detail', () => {
  expect(found('m')).toEqual(['moku', 'mu'])
  expect(found('mu')).toEqual(['mu'])
  expect(found('geh')).toEqual(['tawa', 'pi'])
})

test('several words must all match', () => {
  expect(found('to eat', 'en')).toEqual(['moku'])
  expect(found('to fly', 'en')).toEqual([])
})

test('shows the detail when only the detail explains the match', () => {
  const shown = (query: string) => search(list, query, 'de')[0]?.shown
  expect(shown('trink')).toEqual(['to eat, to drink', 'essen, trinken'])
  expect(shown('Essen')).toEqual(['food', 'Essen'])
  expect(shown('gehen')).toEqual(['towards', 'zu, nach'])
})

test('nothing typed gives everything, only signs give nothing', () => {
  expect(found('  ')).toEqual(list.map(({ word }) => word))
  expect(found('?!')).toEqual([])
})

test('the detail does not repeat the meaning', () => {
  expect(rest('Wasser', 'Wasser, dünne Flüssigkeiten')).toBe('dünne Flüssigkeiten')
  expect(rest('Bild, Schrift', 'Bild, Schrift; zeichnen')).toBe('zeichnen')
  expect(rest('Papier, Buch', 'Papier, Karte, Buch')).toBe('Papier, Karte, Buch')
  expect(rest('hand', 'handle, arm')).toBe('handle, arm')
  expect(rest('Ding', 'Ding')).toBe('')
})

test('common words lead to the right entry', async () => {
  const find = await tokiPona.loadFind()
  const course = tokiPona.words.map((entry) => ({ ...entry, find: find[entry.word] }))
  const expected: [Language, Record<string, string>][] = [
    ['de', { Haus: 'tomo', Auge: 'lukin', gehen: 'tawa', schön: 'pona', lesen: 'lukin', kaufen: 'esun', spielen: 'musi', Blume: 'kasi', Stuhl: 'supa', warm: 'seli', hallo: 'toki', danke: 'pona', machen: 'pali', sein: 'lon', nein: 'ala' }],
    ['en', { house: 'tomo', eye: 'lukin', go: 'tawa', beautiful: 'pona', read: 'lukin', buy: 'esun', play: 'musi', flower: 'kasi', chair: 'supa', warm: 'seli', hello: 'toki', thanks: 'pona', make: 'pali', be: 'lon', no: 'ala' }],
  ]
  for (const [language, queries] of expected)
    for (const [query, word] of Object.entries(queries)) expect(search(course, query, language)[0]?.entry.word, query).toBe(word)
})
