import { words } from './order'
import type { Name, Step, Text, Word } from './types'

export type Item = {
  kind: 'sign' | 'sentence' | 'name'
  line: string
  means: Text
  detail?: Text
  /** The words that spell the names of the line, one word per letter. */
  spelling: Record<string, string[]>
}
type Sentence = { line: string; means: Text }

const ROUND = 8
export const SENTENCES = 3
const isName = (word: string) => /^\p{Lu}/u.test(word)

/** Only steps that translate the whole line. The answers of a quiz are often just a part of it. */
export const sentencesOf = (steps: Step[]): Sentence[] =>
  steps.flatMap((step) => (step.kind === 'build' ? [{ line: step.answer, means: step.goal }] : step.kind === 'read' ? [{ line: step.line, means: step.means }] : []))

/** Any word may stand for its first letter in a name, so one that the learner knows does. */
export function spell(name: string, known: string[]) {
  const letters = [...name.toLowerCase()].map((letter) => known.find((word) => word.startsWith(letter)))
  return letters.every((word) => word !== undefined) ? letters : undefined
}

/** Nothing if the line holds a sign that is not known yet. */
function toItem(kind: Item['kind'], { line, means }: Sentence, known: string[]): Item[] {
  const spelling: Item['spelling'] = {}
  for (const word of words(line)) {
    if (!isName(word)) {
      if (!known.includes(word)) return []
      continue
    }
    const letters = spell(word, known)
    if (!letters) return []
    spelling[word] = letters
  }
  return [{ kind, line, means, spelling }]
}

export const readable = (sentences: Sentence[], known: string[]) =>
  sentences.filter(({ line }) => words(line).length > 1).flatMap((sentence) => toItem('sentence', sentence, known))

export function pick<T>(from: T[], count: number, random: () => number) {
  const left = [...from]
  return Array.from({ length: Math.min(count, left.length) }, () => left.splice(Math.floor(random() * left.length), 1)[0]!)
}

/** From single signs over whole sentences to a name. Signs take the place of what is not there yet. */
export function readingRound(learned: Word[], sentences: Item[], names: Name[], done: string[], random = Math.random): Item[] {
  const known = learned.map(({ word }) => word)
  const lines = pick(sentences, SENTENCES, random).sort((a, b) => words(a.line).length - words(b.line).length)
  const name = pick(names.filter(({ part }) => done.includes(part)).flatMap((name) => toItem('name', name, known)), 1, random)
  const signs = pick(learned, ROUND - lines.length - name.length, random)
  return [...signs.map(({ word, meaning, detail }): Item => ({ kind: 'sign', line: word, means: meaning, detail, spelling: {} })), ...lines, ...name]
}
