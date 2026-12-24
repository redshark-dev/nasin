import type { Course, Part, Step, Text } from '../../src/types'
import { signs } from './signs'

const titles: Text[] = [
  ['Pronunciation', 'Aussprache'],
  ['First signs', 'Erste Zeichen'],
  ['Simple sentences', 'Einfache Sätze'],
  ['Descriptions', 'Eigenschaften'],
  ['Word roles', 'Wortrollen'],
  ['You and I', 'Ich und du'],
  ['Names', 'Namen'],
  ['On the move', 'Unterwegs'],
  ['Activities', 'Aktivitäten'],
  ['A story', 'Eine Geschichte'],
  ['At home', 'Zu Hause'],
  ['Requests', 'Bitten'],
  ['Elements', 'Elemente'],
  ['Saying no', 'Nein sagen'],
  ['With and like', 'Mit und wie'],
  ['Society', 'Gesellschaft'],
  ['Questions', 'Fragen'],
  ['Feelings', 'Gefühle'],
  ['A chat', 'Ein Gespräch'],
  ['Time', 'Zeit'],
  ['Nature', 'Natur'],
  ['Lovely cats', 'Süße Katzen'],
  ['Places', 'Orte'],
  ['The body', 'Der Körper'],
  ['Numbers', 'Zahlen'],
  ['Love', 'Liebe'],
  ['Colours', 'Farben'],
  ['Moo!', 'Muh!'],
  ['What now?', 'Wie weiter?'],
]

const READ: Text = ['You can read these signs now', 'Diese Zeichen kannst du jetzt lesen']
const SENTENCES: Text = ['You can build sentences with these', 'Damit baust du jetzt Sätze']

const SPOKEN: Record<string, string> = { a: 'ala', e: 'e', i: 'ijo', j: 'jan', k: 'kala', l: 'lili', m: 'moku', n: 'nimi', o: 'ona', p: 'pona', s: 'soweli', t: 'tomo', u: 'uta', w: 'waso' }
const CARTOUCHE = [0xf1990, 0xf1991] as const

/** Names stand in a frame, one sign per letter. */
export function sign(word: string) {
  const code = signs[word]
  if (code) return String.fromCodePoint(code)
  const letters = [...word.toLowerCase()].map((letter) => signs[SPOKEN[letter] ?? ''])
  return String.fromCodePoint(CARTOUCHE[0], ...letters.map((code) => code ?? 0x20), CARTOUCHE[1])
}

export const parts: Part[] = [
  { id: '1', lesson: 1, title: titles[0]!, picture: 'toki', learned: '', can: ['You know these sounds now', 'Diese Laute kennst du jetzt'] },
  { id: '2', lesson: 2, title: titles[1]!, picture: 'sitelen', learned: 'mi moku olin utala sitelen pona', can: READ },
  { id: '3a', lesson: 3, part: 1, title: ['Living things', 'Lebewesen'], picture: 'soweli', learned: 'soweli waso pipi kasi' },
  { id: '3b', lesson: 3, part: 2, title: ['First sentences', 'Erste Sätze'], picture: 'soweli-moku', learned: 'li e lukin sona', can: SENTENCES },
  { id: '3c', lesson: 3, part: 3, title: ['Practice', 'Üben'], picture: 'waso-lukin', learned: 'li e', can: SENTENCES },
]

const lessons = import.meta.glob<{ default: Step[][] }>('./lessons/*.ts')

export const tokiPona: Course = {
  id: 'toki-pona',
  titles,
  parts,
  async load(id) {
    const [, lesson, letter] = /^(\d+)([a-z]?)$/.exec(id) ?? []
    const { default: steps } = await lessons[`./lessons/${lesson}.ts`]!()
    return steps[letter ? letter.charCodeAt(0) - 97 : 0]!
  },
  sign,
  sounds: Object.fromEntries(
    Object.entries(import.meta.glob<string>('./audio/*.mp3', { eager: true, query: '?url', import: 'default' })).map(([path, url]) => [
      path.slice('./audio/'.length, -'.mp3'.length),
      url,
    ]),
  ),
}
