import type { Text, Word } from '../../src/types'

const list: [word: string, part: string, meaning: Text, detail?: Text][] = [
  ['mi', '1a', ['I', 'ich'], ['also: we', 'auch: wir']],
  ['sina', '1a', ['you', 'du'], ['one person or many', 'eine Person oder viele']],
  ['ona', '1a', ['he, she, it', 'er, sie, es'], ['also: they', 'auch: sie alle']],
  ['ni', '1a', ['this', 'das hier'], ['also: that', 'auch: das da']],
  ['lape', '1b', ['to sleep', 'schlafen'], ['to rest', 'sich ausruhen']],
  ['pali', '1b', ['to work', 'arbeiten'], ['to make', 'machen']],
  ['toki', '1b', ['to talk', 'reden'], ['language', 'Sprache']],
  ['pona', '1c', ['good', 'gut'], ['simple', 'einfach']],
  ['ike', '1c', ['bad', 'schlecht'], ['difficult', 'schwierig']],
  ['ala', '1c', ['not', 'nicht'], ['no, nothing', 'kein, nichts']],
]

const LETTERS = { '3a': 'aeiou', '3b': 'jklmn', '3c': 'pstw' }
const FOR_NAMES: Text = ['to spell names', 'zum Buchstabieren von Namen']

export const vocabulary: Word[] = [
  ...list.map(([word, part, meaning, detail]) => ({ word, part, meaning, detail })),
  ...Object.entries(LETTERS).flatMap(([part, letters]) => [...letters].map((word) => ({ word, part, meaning: [`letter ${word.toUpperCase()}`, `Buchstabe ${word.toUpperCase()}`] as const, detail: FOR_NAMES }))),
]
