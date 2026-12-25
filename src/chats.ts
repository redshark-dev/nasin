import { words } from './order'
import type { Line, Talk } from './types'

const isRecord = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null

export const parseTalks = (x: unknown): Talk[] =>
  Array.isArray(x)
    ? x.flatMap((talk) =>
        isRecord(talk) && typeof talk.id === 'number' && Array.isArray(talk.lines)
          ? [{ id: talk.id, lines: talk.lines.flatMap((entry): Line[] => (isRecord(entry) && typeof entry.line === 'string' ? [{ ...(entry.me === true && { me: true }), line: entry.line }] : [])) }]
          : [],
      )
    : []

/** Newest first. Chats in which the learner has written nothing go. */
export const startTalk = (talks: Talk[], id: number, line: string): Talk[] => [{ id, lines: [{ line }] }, ...talks.filter(({ lines }) => lines.some(({ me }) => me))]

const change = (talks: Talk[], id: number, edit: (lines: Line[]) => Line[]) => talks.map((talk) => (talk.id === id ? { id, lines: edit(talk.lines) } : talk))
export const addLine = (talks: Talk[], id: number, line: Line) => change(talks, id, (lines) => [...lines, line])
export const removeLine = (talks: Talk[], id: number, at: number) => change(talks, id, (lines) => lines.filter((_, i) => i !== at))
export const removeTalk = (talks: Talk[], id: number) => talks.filter((talk) => talk.id !== id)

/** Words that are not in the dictionary. Names have a capital letter, and the last word may still be growing. */
export const unknownWords = (draft: string, known: Set<string>) => [
  ...new Set(words(/\p{L}$/u.test(draft) ? draft.replace(/\p{L}+$/u, '') : draft).filter((word) => !known.has(word) && !/^\p{Lu}/u.test(word))),
]
