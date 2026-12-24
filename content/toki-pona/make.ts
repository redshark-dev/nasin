import type { Build, Match, Message, Option, Place, Quiz, Read, Text } from '../../src/types'

/** Puts the right answer first or second, always the same way for the same seed. */
export function mix(seed: string, right: Option, wrong: Option) {
  const second = [...seed].reduce((sum, letter) => (sum * 31 + letter.codePointAt(0)!) >>> 0, 7) % 2
  return second ? { options: [wrong, right], right: 1 } : { options: [right, wrong], right: 0 }
}

const LOOK: Text = ['Not quite. Look at the sign.', 'Nicht ganz. Schau auf das Zeichen.']
const SLOWLY: Text = ['Not quite. Read word by word.', 'Nicht ganz. Lies Wort für Wort.']
const RULE: Text = ['Not quite. Look at the order.', 'Nicht ganz. Achte auf die Reihenfolge.']

/** A new word: guess it from its sign. */
export const word = (tok: string, ask: Text, right: Text, other: Text, sub: Text, wrong = LOOK): Quiz => ({
  kind: 'quiz',
  title: tok,
  front: { signs: tok, form: 'first', word: tok },
  say: tok,
  ask,
  wrong,
  ...mix(tok, right, other),
  back: { signs: tok, small: tok, big: right, sub },
})

/** The second sign of a known word. */
export const form = (tok: string, ask: Text, other: string, big: Text): Quiz => ({
  kind: 'quiz',
  title: tok,
  front: { signs: tok, form: 'second' },
  sayBack: tok,
  ask,
  wrong: LOOK,
  ...mix(tok, tok, other),
  back: { signs: tok, form: 'both', small: tok, big, sub: ['Both signs are right', 'Beide Zeichen sind richtig'] },
})

/** Toki Pona in front, the meaning is the answer, a rule on the back. */
export const phrase = (tok: string, ask: Text, right: Text, other: Text, sub: Text, wrong = SLOWLY): Quiz => ({
  kind: 'quiz',
  title: tok,
  front: { signs: tok, word: tok },
  say: tok,
  ask,
  wrong,
  ...mix(tok, right, other),
  back: { signs: tok, small: tok, big: right, sub },
})

/** The meaning in front, Toki Pona is the answer. */
export const express = (goal: Text, ask: Text, right: string, other: string, sub: Text, wrong = RULE): Quiz => ({
  kind: 'quiz',
  title: goal,
  front: { word: goal },
  sayBack: right,
  ask,
  wrong,
  ...mix(right, right, other),
  back: { signs: right, small: right, big: goal, sub },
})

export const build = (answer: string, goal: Text, junk = '', also?: string[], sub?: Text): Build => ({
  kind: 'build',
  title: goal,
  goal,
  answer,
  also,
  junk: junk ? junk.split(' ') : [],
  sub,
})

/** Every order of the members of a list, for sentences that mean the same in any of them. */
export const orders = (items: string[], between = ' '): string[] =>
  items.length < 2 ? items : items.flatMap((item, i) => orders(items.toSpliced(i, 1), between).map((rest) => item + between + rest))

/** Four words, asked by meaning. */
export const meanings = (goals: Record<string, Text>, tiles = Object.keys(goals)): Match => ({
  kind: 'match',
  title: ['Which word?', 'Welches Wort?'],
  tiles: [...tiles].sort(),
  ask: Object.keys(goals),
  signs: true,
  goals,
})

export const read = (line: string, means: Text, picture?: string, alt?: Text): Read => ({ kind: 'read', title: line, line, means, picture, alt })

export const me = (line: string, means: Text): Message => ({ me: true, line, means })
export const you = (line: string, means: Text): Message => ({ line, means })

export const place = (signs: string, name: Text, text: Text, url: string, link: Text): Place => ({ kind: 'place', title: name, signs, name, text, url, link })
