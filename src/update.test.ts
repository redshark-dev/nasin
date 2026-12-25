import { expect, test } from 'vitest'
import { tokiPona } from '../content/toki-pona/course'
import { inRound } from './update'

test('a new version waits for the end of lessons and of every exercise', () => {
  const rounds = ['start/2', 'lesson/3a/1', ...tokiPona.practice.map(({ exercise }) => exercise)]
  expect(rounds.filter((round) => !inRound(`#/${round}`))).toEqual([])
  expect(['', '#/', '#/all', '#/practice', '#/words/moku', '#/done/3a', '#/settings'].filter(inRound)).toEqual([])
})
