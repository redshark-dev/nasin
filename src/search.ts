import { words } from './order'
import { pick } from './text'
import type { Language, Text, Word } from './types'

const tokens = (text: string) =>
  words(
    text
      .toLowerCase()
      .normalize('NFD')
      .replace(/\p{M}/gu, '')
      .replaceAll('ß', 'ss'),
  )

export type Findable = Word & { find?: Text }
export type Hit = { entry: Word; shown: Text }

/** Best matches first, otherwise in the order given. `shown` is the text that explains the match. */
export function search(list: Findable[], query: string, language: Language): Hit[] {
  const asked = tokens(query)
  if (!asked.length) return query.trim() ? [] : list.map((entry) => ({ entry, shown: entry.meaning }))
  return list
    .flatMap((entry) => {
      const [meaning, detail, find] = [entry.meaning, entry.detail ?? '', entry.find ?? ''].map((text) => tokens(pick(text, language))) as [string[], string[], string[]]
      const starts = (field: string[], token: string) => field.some((word) => word.startsWith(token))
      const ranks = asked.map((token) =>
        [
          entry.word === token,
          meaning.includes(token),
          find.includes(token),
          entry.word.startsWith(token),
          detail.includes(token),
          starts(meaning, token),
          starts(find, token),
          starts(detail, token),
        ].indexOf(true),
      )
      if (ranks.includes(-1)) return []
      const inDetail = !asked.every((token) => starts([entry.word, ...meaning], token)) && asked.every((token) => starts(detail, token))
      return [{ entry, shown: inDetail ? entry.detail! : entry.meaning, rank: Math.max(...ranks) }]
    })
    .sort((a, b) => a.rank - b.rank)
}

/** The detail without the meaning it repeats at its start. */
export function rest(meaning: string, detail: string) {
  if (!detail.startsWith(meaning)) return detail
  const after = detail.slice(meaning.length)
  return !after || /^[,;] /.test(after) ? after.slice(2) : detail
}
