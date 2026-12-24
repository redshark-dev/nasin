import { words } from './order'
import type { Build, Change, Changing, Quiz, Step, Text, Word } from './types'

export type Sentence = { line: string; means: Text }

const ROUND = 5
const SENTENCES = 3
/** Longer lines are hard to keep in mind without seeing them. */
const LONGEST = 7

/** Only steps that translate the whole line. The answers of a quiz are often just a part of it. */
export const sentencesOf = (steps: Step[]): Sentence[] =>
  steps.flatMap((step) => (step.kind === 'build' ? [{ line: step.answer, means: step.goal }] : step.kind === 'read' ? [{ line: step.line, means: step.means }] : []))

/** Two words are no puzzle. */
export const buildable = (steps: Step[]) => steps.filter((step): step is Build => step.kind === 'build' && words(step.answer).length > 2)

export function pick<T>(from: T[], count: number, random: () => number) {
  const left = [...from]
  return Array.from({ length: Math.min(count, left.length) }, () => left.splice(Math.floor(random() * left.length), 1)[0]!)
}

/** Names have no recording, so they count as unknown. */
export const audible = (sentences: Sentence[], known: string[]) =>
  sentences.filter(({ line }) => {
    const all = words(line)
    return all.length > 1 && all.length <= LONGEST && all.every((word) => known.includes(word))
  })

/** Sentences the learner has met in a lesson, short ones first. */
export const buildingRound = (sentences: Build[], random = Math.random) => pick(sentences, ROUND, random).sort((a, b) => words(a.answer).length - words(b.answer).length)

/** Sentences of finished lessons, short ones first. The answers are mixed. */
export const changingRound = (changes: Change[], done: string[], random = Math.random): Changing[] =>
  pick(changes.filter(({ part }) => done.includes(part)), ROUND, random)
    .map(({ pieces }): Changing => ({
      kind: 'change',
      title: pieces.map(({ line }) => line).join(' '),
      pieces: pieces.map(({ text, line, wrong }) => ({ text, line, options: pick([line, ...wrong], wrong.length + 1, random) })),
    }))
    .sort((a, b) => a.pieces.length - b.pieces.length)

const clash = (a: Text, b: Text) => (typeof a === 'string' || typeof b === 'string' ? a === b : a[0] === b[0] || a[1] === b[1])

/** The wrong answers are what sounds most alike, so the whole line has to be understood. */
function question(right: Sentence, others: Sentence[], parts: (line: string) => string[], random: () => number): Quiz[] {
  const heard = parts(right.line)
  const alike = ({ line }: Sentence) => {
    const own = parts(line)
    return own.filter((part) => heard.includes(part)).length / Math.max(own.length, heard.length)
  }
  const options = [right.means]
  for (const { means } of pick(others, others.length, random).sort((a, b) => alike(b) - alike(a)))
    if (options.length < 3 && !options.some((option) => clash(option, means))) options.push(means)
  if (options.length < 3) return []
  const mixed = pick(options, 3, random)
  return [
    {
      kind: 'quiz',
      title: right.means,
      front: { ear: true },
      say: right.line,
      ask: ['What do you hear?', 'Was hörst du?'],
      wrong: ['Not quite. Listen once more.', 'Nicht ganz. Hör noch einmal hin.'],
      options: mixed,
      right: mixed.indexOf(right.means),
      back: { signs: right.line, small: right.line, big: right.means },
    },
  ]
}

/** Single words first, then whole lines. Words take the place of lines that are not there yet. */
export function listeningRound(learned: Word[], sentences: Sentence[], random = Math.random): Quiz[] {
  const single = learned.map(({ word, meaning }) => ({ line: word, means: meaning }))
  const lines = pick(sentences, SENTENCES, random)
    .sort((a, b) => words(a.line).length - words(b.line).length)
    .flatMap((line) => question(line, sentences, words, random))
  return [...pick(single, ROUND - lines.length, random).flatMap((word) => question(word, single, (line) => [...line], random)), ...lines]
}
