/** The words of a sentence without punctuation. */
export const words = (line: string) => line.split(/[^\p{L}]+/u).filter(Boolean)

export const matches = (line: string[], answer: string, also: string[] = []) =>
  [answer, ...also].some((accepted) => words(accepted).join(' ') === line.join(' '))

/** How many words at the start of the line are in place. */
export const rightSoFar = (line: string[], answer: string, also: string[] = []) =>
  Math.max(
    ...[answer, ...also].map((accepted) => {
      const wrong = words(accepted).findIndex((word, i) => word !== line[i])
      return wrong < 0 ? words(accepted).length : wrong
    }),
  )

/** Mixes the words the same way on every visit and never shows them in the right order. */
export function shuffle(answer: string, junk: string[] = []) {
  const line = words(answer)
  let seed = [...answer].reduce((sum, letter) => (sum * 31 + letter.codePointAt(0)!) >>> 0, 7)
  const chips = [...line, ...junk]
  for (let i = chips.length - 1; i > 0; i--) {
    seed = (seed * 1103515245 + 12345) >>> 0
    const j = Math.floor((seed / 2 ** 32) * (i + 1))
    ;[chips[i], chips[j]] = [chips[j]!, chips[i]!]
  }
  return chips.slice(0, line.length).join(' ') === line.join(' ') ? chips.reverse() : chips
}
