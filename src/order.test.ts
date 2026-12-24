import { expect, test } from 'vitest'
import { matches, shuffle, words } from './order'

test('words drops punctuation', () => {
  expect(words('n... mi sona ala. taso, a!')).toEqual(['n', 'mi', 'sona', 'ala', 'taso', 'a'])
})

test('matches accepts the answer and its variants only', () => {
  expect(matches(['mi', 'moku'], 'mi moku.')).toBe(true)
  expect(matches(['moku', 'mi'], 'mi moku.')).toBe(false)
  expect(matches(['mi'], 'mi moku.')).toBe(false)
  expect(matches(['pona', 'mi'], 'mi pona', ['pona mi'])).toBe(true)
  expect(matches([], 'mi')).toBe(false)
})

test('shuffle keeps every word, repeats itself and never gives the answer away', () => {
  for (const answer of ['mi moku', 'soweli suli li sona e suli soweli.', 'ona li lon ala lon ma Mewika?', 'jan ala']) {
    for (const junk of [[], ['e']]) {
      const chips = shuffle(answer, junk)
      expect([...chips].sort()).toEqual([...words(answer), ...junk].sort())
      expect(chips).toEqual(shuffle(answer, junk))
      expect(chips.slice(0, words(answer).length).join(' ')).not.toBe(words(answer).join(' '))
    }
  }
})
