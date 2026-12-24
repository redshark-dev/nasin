import type { Quiz, Text } from '../../src/types'
import { mix } from '../toki-pona/make'

const WATCH: Text = ['Not quite. Watch once more.', 'Nicht ganz. Schau noch einmal hin.']
const MEANS: Text = ['What does this sign mean?', 'Was heißt diese Gebärde?']
const LETTER: Text = ['Which letter is this?', 'Welcher Buchstabe ist das?']

/** A video in front, the meaning is the answer. */
export const sign = (film: string, right: Text, other: Text, sub?: Text, ask = MEANS): Quiz => ({
  kind: 'quiz',
  title: right,
  front: { film },
  ask,
  wrong: WATCH,
  ...mix(`${film} ${other[0]}`, right, other),
  back: { film, big: right, sub },
})

/** The word again, with another wrong answer. */
export const again = (film: string, right: Text, other: Text) => sign(film, right, other, undefined, ['And once more?', 'Und noch einmal?'])

const capital = (letter: string): Text => [letter.toUpperCase(), letter.toUpperCase()]

export const letter = (film: string, other: string, sub?: Text) => sign(film, capital(film), capital(other), sub, LETTER)
