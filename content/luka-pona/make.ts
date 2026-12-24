import type { Quiz, Text, Word } from '../../src/types'
import { mix } from '../toki-pona/make'

const WATCH: Text = ['Not quite. Watch once more.', 'Nicht ganz. Schau noch einmal hin.']
const MEANS: Text = ['What does this sign mean?', 'Was heißt diese Gebärde?']
const LETTER: Text = ['Which letter is this?', 'Welcher Buchstabe ist das?']

/** A video in front, the meaning is the answer. */
export const sign = (film: string, right: Text, other: Text, sub?: Text, ask: Text = MEANS): Quiz => ({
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

const SEVERAL: Text = ['What does this sign mean? There are several ways.', 'Was heißt diese Gebärde? Es gibt mehrere Arten.']

/** Every sign of a part once, then two of them again. The wrong answer is another sign of the part. */
export function drill(entries: Word[], several: Set<string>) {
  const other = (i: number) => entries[i % entries.length]!.meaning
  return [
    ...entries.map(({ word, meaning, detail }, i) => sign(word, meaning, other(i + 2), detail, several.has(word) ? SEVERAL : MEANS)),
    ...[1, 3].map((i) => again(entries[i]!.word, entries[i]!.meaning, other(i + 1))),
  ]
}

export const letter = (film: string, other: string, sub?: Text) => sign(film, capital(film), capital(other), sub, LETTER)
