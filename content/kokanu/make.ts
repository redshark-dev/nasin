import type { Build, Match, Quiz, Text } from '../../src/types'
import { mix } from '../toki-pona/make'

const LOOK: Text = ['Not quite. Read the hint once more.', 'Nicht ganz. Lies noch einmal den Hinweis.']

const quiz = (title: Text, front: Text, ask: Text, right: Text, other: Text, back: Quiz['back']): Quiz => ({
  kind: 'quiz',
  title,
  front: { word: front },
  ask,
  wrong: LOOK,
  ...mix(typeof title === 'string' ? title : title[0], right, other),
  back,
})

export const word = (kok: string, ask: Text, right: Text, other: Text, sub?: Text, picture?: string) => quiz(kok, kok, ask, right, other, { picture, small: kok, big: right, sub })

/** Kokanu in front, the meaning is the answer. */
export const sentence = (kok: string, ask: Text, right: Text, other: Text, sub: Text) => quiz(kok, kok, ask, right, other, { small: kok, big: right, sub })

/** The meaning in front, Kokanu is the answer. */
export const express = (goal: Text, ask: Text, right: string, other: string, sub: Text) => quiz(goal, goal, ask, right, other, { small: right, big: goal, sub })

export const build = (answer: string, goal: Text, junk: string, sub?: Text): Build => ({ kind: 'build', title: goal, goal, answer, junk: junk.split(' '), sub })

export const meanings = (goals: Record<string, Text>): Match => ({ kind: 'match', title: ['Which word?', 'Welches Wort?'], tiles: Object.keys(goals).sort(), ask: Object.keys(goals), goals })
