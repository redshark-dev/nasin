import type { Course, Part, Step, Text } from '../../src/types'
import { names } from './names'
import { second, signs } from './signs'
import { vocabulary } from './words'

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
  ['Colors', 'Farben'],
  ['Moo!', 'Muh!'],
  ['What now?', 'Wie weiter?'],
  ['Many styles', 'Viele Stile'],
]

const READ: Text = ['You can read these signs now', 'Diese Zeichen kannst du jetzt lesen']
const SENTENCES: Text = ['You can build sentences with these', 'Damit baust du jetzt Sätze']
const ROLES: Text = ['These words can play many roles', 'Diese Wörter haben viele Rollen']
const READING: Text = ['You read this in Toki Pona', 'Das hast du auf Toki Pona gelesen']
const QUESTIONS: Text = ['You can ask questions now', 'Jetzt kannst du Fragen stellen']
const COUNT: Text = ['You can count with these', 'Damit kannst du zählen']

const SPOKEN: Record<string, string> = { a: 'ala', e: 'e', i: 'ijo', j: 'jan', k: 'kasi', l: 'lili', m: 'moku', n: 'ni', o: 'ona', p: 'pona', s: 'soweli', t: 'tomo', u: 'uta', w: 'waso' }
const CARTOUCHE = [0xf1990, 0xf1991] as const
const SECOND = '\ufe01'

/** Names stand in a frame, one sign per letter. */
export function sign(word: string, spelling = [...word.toLowerCase()].map((letter) => SPOKEN[letter] ?? ''), other = false) {
  const code = signs[word]
  if (code) return String.fromCodePoint(code) + (other && second.includes(word) ? SECOND : '')
  return String.fromCodePoint(CARTOUCHE[0], ...spelling.map((letter) => signs[letter] ?? 0x20), CARTOUCHE[1])
}

type Entry = [title: Text, learned: string, can?: Text, picture?: string]

const lesson = (number: number, picture: string, ...entries: Entry[]): Part[] =>
  entries.map(([title, learned, can, own], i) => ({
    id: entries.length > 1 ? `${number}${String.fromCharCode(97 + i)}` : `${number}`,
    lesson: number,
    part: entries.length > 1 ? i + 1 : undefined,
    title,
    picture: own ?? picture,
    learned,
    can,
  }))

const PRACTICE: Text = ['Practice', 'Üben']

export const parts: Part[] = [
  ...lesson(1, 'toki', [titles[0]!, '', ['You know these sounds now', 'Diese Laute kennst du jetzt']]),
  ...lesson(2, 'sitelen', [titles[1]!, 'mi moku olin utala sitelen pona', READ]),
  ...lesson(
    3,
    'soweli',
    [['Living things', 'Lebewesen'], 'soweli waso pipi kasi'],
    [['First sentences', 'Erste Sätze'], 'li e lukin sona', SENTENCES, 'soweli-moku'],
    [PRACTICE, 'li e', SENTENCES, 'waso-lukin'],
  ),
  ...lesson(4, 'suli', [['Big and small', 'Groß und klein'], 'suli lili pona ike'], [['Strong and cute', 'Stark und süß'], 'wawa suwi sona'], [['Whole sentences', 'Ganze Sätze'], 'li e', SENTENCES]),
  ...lesson(5, 'moku-suli', [['One word, many roles', 'Ein Wort, viele Rollen'], 'sona lukin suli wawa', ROLES], [['Word order', 'Die Reihenfolge'], 'li e', SENTENCES], [PRACTICE, 'pona suli moku lukin', ROLES]),
  ...lesson(6, 'ni', [['Pointing at things', 'Auf Dinge zeigen'], 'ni li'], [['You and others', 'Du und die anderen'], 'mi sina ona ni'], [['Without li', 'Ohne li'], 'mi sina', SENTENCES], [PRACTICE, 'mi sina ona ni', SENTENCES]),
  ...lesson(7, 'nimi', [['People and places', 'Leute und Orte'], 'jan tomo ma toki sitelen nimi'], [['Names', 'Namen'], 'nimi jan ma toki', READ], [['Talking about people', 'Über Leute reden'], 'nimi jan toki tomo', SENTENCES], [PRACTICE, 'sitelen ma nimi jan', SENTENCES]),
  ...lesson(8, 'tawa', [['Coming and going', 'Kommen und gehen'], 'kama awen pana weka tawa lon tan'], [['Where to?', 'Wohin?'], 'tawa lon tan', SENTENCES], [['Around the world', 'Um die Welt'], 'tawa lon tan', SENTENCES], [PRACTICE, 'weka pana kama awen', SENTENCES]),
  ...lesson(9, 'musi', [['Sounds and fun', 'Klang und Spaß'], 'lape kalama musi nasa utala'], [['Want and can', 'Wollen und können'], 'wile ken alasa kama awen'], [['Whole sentences', 'Ganze Sätze'], 'wile ken alasa kama', SENTENCES], [PRACTICE, 'utala kalama musi wile', SENTENCES]),
  ...lesson(10, 'mumu', [['Mumu sleeps', 'Mumu schläft'], 'soweli lape kasi kalama', READING, 'mumu-lape'], [['A loud bird', 'Ein lauter Vogel'], 'waso kalama wile moku', READING, 'siju'], [['A big caterpillar', 'Eine große Raupe'], 'pona pana pipi moku', READING, 'mumu-siju']),
  ...lesson(11, 'tomo', [['Things at home', 'Dinge zu Hause'], 'ilo lipu poki supa lupa len'], [['Open and close', 'Auf und zu'], 'open pini jo ijo'], [['In my room', 'In meinem Zimmer'], 'jo ijo poki ilo', SENTENCES], [PRACTICE, 'len lupa supa lipu', SENTENCES]),
  ...lesson(12, 'o', [['Please!', 'Bitte!'], 'o'], [PRACTICE, 'o', SENTENCES]),
  ...lesson(13, 'seli', [['Hot, cold, hard, soft', 'Heiß, kalt, hart, weich'], 'telo kon kiwen ko seli lete sewi'], [['Wide meanings', 'Weite Bedeutungen'], 'kiwen ko telo kon'], [PRACTICE, 'sewi lete telo ko', SENTENCES], [['More practice', 'Noch mehr üben'], 'kon seli lete sewi', SENTENCES]),
  ...lesson(14, 'ala', [['Not and nobody', 'Nicht und niemand'], 'ala'], [PRACTICE, 'ala', SENTENCES], [['Not allowed', 'Nicht erlaubt'], 'ken ala', SENTENCES]),
  ...lesson(15, 'pali', [['Alike and different', 'Gleich und anders'], 'sama ante pali kepeken leko'], [['Working with tools', 'Mit Werkzeug arbeiten'], 'kepeken sama pali ante', SENTENCES], [['Moving a house', 'Ein Haus bewegen'], 'tawa lon tan sama', ROLES], [PRACTICE, 'kepeken sama ante pali', SENTENCES]),
  ...lesson(16, 'esun', [['Money and paths', 'Geld und Wege'], 'kulupu nasin esun mani mute moli'], [['Buying and selling', 'Kaufen und verkaufen'], 'esun mani mute kulupu', SENTENCES], [['We and you all', 'Wir und ihr'], 'mi sina mute', SENTENCES], [PRACTICE, 'kulupu nasin moli mute', SENTENCES]),
  ...lesson(17, 'seme', [['Yes or no?', 'Ja oder nein?'], 'ala', QUESTIONS], [['Right?', 'Oder?'], 'seme anu'], [['What, who, where?', 'Was, wer, wo?'], 'seme', QUESTIONS], [PRACTICE, 'seme anu ala', QUESTIONS]),
  ...lesson(18, 'pilin', [['How are you?', 'Wie geht es dir?'], 'pilin jaki monsuta pakala'], [['One word is enough', 'Ein Wort genügt'], 'toki pona sona lon wawa kama'], [['Ah!', 'Ah!'], 'a'], [PRACTICE, 'pilin pakala monsuta jaki', SENTENCES]),
  ...lesson(19, 'ilo-toki', [['Are you well?', 'Geht es dir gut?'], 'pilin seme ken pakala', READING], [['A helping hand', 'Eine Hilfe'], 'supa poki esun len', READING]),
  ...lesson(20, 'tenpo', [['Sun and moon', 'Sonne und Mond'], 'tenpo suno mun sike sin poka'], [['Past and future', 'Gestern und morgen'], 'tenpo kama pini poka', SENTENCES], [['Setting the scene', 'Der Rahmen'], 'la tenpo ken sin'], [['If and when', 'Wenn und dann'], 'la', SENTENCES]),
  ...lesson(21, 'kala', [['Animals and food', 'Tiere und Essen'], 'kala akesi pan kili soko namako misikeke'], [['A pizza', 'Eine Pizza'], 'pan e li kili', SENTENCES], [PRACTICE, 'soko kili pan akesi', SENTENCES]),
  ...lesson(22, 'soweli-suwi', [['Very lovely', 'Sehr süß'], 'pi mute'], [PRACTICE, 'pi', SENTENCES]),
  ...lesson(23, 'poka', [['Inside and outside', 'Innen und außen'], 'insa anpa sinpin monsi selo'], [['Whose is it?', 'Wem gehört es?'], 'pi insa sinpin anpa', SENTENCES], [PRACTICE, 'selo insa monsi pi', SENTENCES], [['Around the world', 'Um die Welt'], 'pi', SENTENCES]),
  ...lesson(24, 'sijelo', [['Head and hand', 'Kopf und Hand'], 'lawa kute uta luka noka'], [['From hair to toe', 'Von Haar bis Zeh'], 'sijelo nena palisa linja'], [PRACTICE, 'lawa kute uta luka', SENTENCES], [['Listening and leading', 'Hören und führen'], 'kute lawa nena luka', SENTENCES]),
  ...lesson(25, 'nanpa', [['One to ten', 'Eins bis zehn'], 'wan tu luka', COUNT], [['First and all', 'Das erste und alle'], 'ale kipisi nanpa'], [PRACTICE, 'wan tu luka nanpa', SENTENCES]),
  ...lesson(26, 'olin', [['Family and love', 'Familie und Liebe'], 'olin mama meli mije tonsi unpa'], [['Who you are', 'Wer du bist'], 'meli mije tonsi olin', SENTENCES], [['Together', 'Zusammen'], 'en', SENTENCES]),
  ...lesson(27, 'kule', [['Red, yellow, blue', 'Rot, gelb, blau'], 'kule loje jelo laso walo pimeja kin'], [['Signs and shades', 'Zeichen und Töne'], 'laso kin tomo kasi', READ], [PRACTICE, 'pimeja jelo walo loje', SENTENCES]),
  ...lesson(28, 'mu', [['Only and but', 'Nur und aber'], 'taso n'], [['Raccoons', 'Waschbären'], 'mu kijetesantakalu']),
  ...lesson(29, 'nasin', [titles[28]!, 'sina ken toki pona', ['You can speak Toki Pona now', 'Du kannst jetzt Toki Pona']]),
  ...lesson(
    30,
    'nasin-mute',
    [['Two signs', 'Zwei Formen'], second.join(' '), ['You know both signs of these words', 'Von diesen Wörtern kennst du beide Zeichen']],
    [['Other words', 'Andere Wörter'], 'oko ali namako kin', ['Some people use these differently', 'Diese Wörter benutzen manche anders']],
    [['Two ways to count', 'Zweimal zählen'], 'mute ale luka', ['You finished the whole course', 'Du hast den ganzen Kurs geschafft']],
  ),
]

const lessons = import.meta.glob<{ default: Step[][] }>('./lessons/*.ts')

export const tokiPona: Course = {
  id: 'toki-pona',
  name: 'Toki Pona',
  lang: 'tok',
  picture: 'toki',
  titles,
  parts,
  words: vocabulary,
  practice: [
    { exercise: 'review', sign: 'sin' },
    { exercise: 'listen', sign: 'kute' },
    { exercise: 'build', sign: 'toki', from: '3c 4c 5c 6a 6b 6c 6d 7c 7d 8b 8c 8d 9a 9c 9d 11c 11d 12a 12b 13c 13d 14b 14c 15b 15c 15d 16b 16c 16d 17a 17b 17c 17d 18b 18c 18d 20b 20c 20d 21b 21c 22b 23c 23d 24c 24d 25a 25c 26b 26c 27c 28a 28b 30b 30c'.split(' ') },
    { exercise: 'change', sign: 'ante', from: '3c 4c 5c 6a 6b 6c 6d 7c 8b 8c 8d 9a 9d 11c 11d 13c 14b 15b 16b 16d 21b 23c 24c 24d 25c 26b 28b'.split(' ') },
    { exercise: 'read', sign: 'lukin' },
    { exercise: 'write', sign: 'sitelen' },
    { exercise: 'chat', sign: 'ilo', from: ['3c'] },
  ],
  chat: {
    open: 'toki! sina wile toki e seme?',
    tasks: [
      { text: ['Tell what you ate today.', 'Erzähl, was du heute gegessen hast.'], line: 'toki! sina moku e seme lon tenpo suno ni?' },
      { text: ['Tell how you feel and why.', 'Erzähl, wie es dir geht und warum.'], line: 'toki! sina pilin seme?' },
      { text: ['Describe an animal.', 'Beschreib ein Tier.'], line: 'toki! soweli seme li pona tawa sina?' },
      { text: ['Describe your home.', 'Beschreib dein Zuhause.'], line: 'toki! tomo sina li seme?' },
      { text: ['Tell about a friend.', 'Erzähl von einem Freund oder einer Freundin.'], line: 'toki! jan pona sina li seme?' },
      { text: ['Tell what you want to do tomorrow.', 'Erzähl, was du morgen machen willst.'], line: 'toki! tenpo suno kama la sina wile pali e seme?' },
      { text: ['Tell what you see around you.', 'Erzähl, was du um dich herum siehst.'], line: 'toki! sina lukin e seme lon tenpo ni?' },
    ],
  },
  names,
  async loadStrokes() {
    const { strokes, secondStrokes } = await import('./strokes')
    return { first: strokes, second: secondStrokes }
  },
  loadChanges: async () => (await import('./changes')).changes,
  loadFind: async () => (await import('./find')).find,
  async load(id) {
    const [, lesson, letter] = /^(\d+)([a-z]?)$/.exec(id) ?? []
    const { default: steps } = await lessons[`./lessons/${lesson}.ts`]!()
    return steps[letter ? letter.charCodeAt(0) - 97 : 0]!
  },
  sign,
  forms: { part: '30a', words: second },
  sounds: Object.fromEntries(
    Object.entries(import.meta.glob<string>('./audio/*.mp3', { eager: true, query: '?url', import: 'default' })).map(([path, url]) => [
      path.slice('./audio/'.length, -'.mp3'.length),
      url,
    ]),
  ),
}
