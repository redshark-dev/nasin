import { expect, test } from 'vitest'
import { addLine, parseTalks, removeLine, removeTalk, startTalk, unknownWords } from './chats'

test('keeps valid chats and drops the rest', () => {
  expect(parseTalks([{ id: 1, lines: [{ me: true, line: 'toki' }, { me: 1, line: 'pona' }, { line: 2 }, null] }, { id: 'x', lines: [] }, 3])).toEqual([{ id: 1, lines: [{ me: true, line: 'toki' }, { line: 'pona' }] }])
  for (const broken of [undefined, null, {}, 'x']) expect(parseTalks(broken)).toEqual([])
})

test('messages and chats can be added and deleted', () => {
  const one = addLine(startTalk([], 1, 'toki!'), 1, { me: true, line: 'mi moku' })
  const two = startTalk(one, 2, 'toki!')
  expect(two.map(({ id }) => id)).toEqual([2, 1])
  expect(startTalk(two, 3, 'toki!').map(({ id }) => id)).toEqual([3, 1])
  expect(removeLine(two, 1, 0)[1]).toEqual({ id: 1, lines: [{ me: true, line: 'mi moku' }] })
  expect(removeTalk(two, 2)).toEqual(one)
  // An answer that arrives after its chat was deleted.
  expect(addLine(one, 2, { line: 'pona' })).toEqual(one)
})

test('unknown words are named once they are complete', () => {
  const known = new Set(['mi', 'moku', 'e', 'jan'])
  expect(unknownWords('mi moku e ban', known)).toEqual([])
  expect(unknownWords('mi moku e banana ', known)).toEqual(['banana'])
  expect(unknownWords('banana, banana! jan Lisa ', known)).toEqual(['banana'])
})
