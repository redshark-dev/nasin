import type { Partner } from '../../server/reply.ts'
import { vocabulary } from './words.ts'

const known = new Set(vocabulary.map(({ word }) => word))

const helpers = ['wile', 'ken', 'kama', 'awen']
/** These need `e` before what they act on. */
const acting = ['pali', 'pana', 'toki', 'moku', 'lukin', 'sona', 'olin', 'jo', 'kute', 'alasa', 'esun', 'kepeken']
/** What may follow such a word without `e`. */
const afterActing = ['mute', 'pona', 'ala', 'lili', 'suli', 'sin', 'kin', 'ike', 'wawa', 'musi', 'ante', 'sama', 'lon', 'tawa', 'tan', 'kepeken', 'poka', 'e', 'anu', 'seme', 'a']
const mayPrecedeMi = ['e', 'en', 'la', 'lon', 'tawa', 'tan', 'kepeken', 'sama', 'poka']
const joints = ['li', 'e', 'pi', 'en', 'la']
const alone = /^(a|toki|pona|ike|ken|suli|suwi|musi|wawa|toki pona|(tawa|lape|kama|moku|musi|awen) pona|(pona|ike|suli|suwi|toki|musi|wawa) (a|mute))( (jan )?\p{Lu}\p{L}*| jan pona)?( a)?$/u

const sentences = (text: string) => (text.match(/[^.!?]+[.!?]*/g) ?? []).map((line) => ({ words: line.match(/\p{L}+/gu) ?? [], end: line.match(/[.!?]+\s*$/)?.[0].trim() ?? '.' })).filter(({ words }) => words.length)

/** The words after the context, where they start, and where the verb is. */
function parts(all: string[]) {
  const start = all.lastIndexOf('la') + 1 || (['taso', 'a'].includes(all[0]!) ? 1 : 0)
  const s = all.slice(start)
  const speaker = ['mi', 'sina'].includes(s[0]!) && !['en', 'mute', 'tu', 'li'].includes(s[1]!)
  let verb = speaker || s[0] === 'o' ? 1 : s.indexOf('li') + 1
  while (helpers.includes(s[verb]!) && s[verb + 1] && !['e', 'lon', 'tawa', 'tan'].includes(s[verb + 1]!)) verb += s[verb + 1] === 'ala' ? (s[verb + 2] === s[verb] ? 3 : 2) : 1
  return { start, s, speaker, verb }
}
const asks = (s: string[]) => s.includes('seme') || s.some((word, i) => s[i + 1] === 'ala' && s[i + 2] === word)

function mendOne(all: string[], question: boolean) {
  if (alone.test(all.join(' '))) return all
  let { start, s } = parts(all)
  if (['mi', 'sina'].includes(s[0]!) && s[1] === 'li') s = [s[0]!, ...s.slice(2)]
  if (s[0] === 'ona' && !s.includes('li')) s = ['ona', 'li', ...s.slice(1)]
  const { verb } = parts(s)
  if (question && !asks(s)) {
    const no = s.indexOf('ala')
    if (no > 0) {
      const rest = s.slice(no + 1)
      s = [...s.slice(0, no), 'ala', s[no - 1]!, ...(joints.includes(rest[0]!) || ['lon', 'tawa', 'tan'].includes(rest[0]!) ? rest : rest.slice(1))]
    } else if (s[verb]) {
      const first = parts(s).speaker ? 1 : s.indexOf('li') + 1
      const at = helpers.includes(s[first]!) ? first : verb
      s = [...s.slice(0, at + 1), 'ala', s[at]!, ...s.slice(at + 1)]
    }
  }
  const at = parts(s).verb
  const last = s[at + 1] === 'ala' && s[at + 2] === s[at] ? at + 2 : at
  if (acting.includes(s[last]!) && s[last + 1] && !afterActing.includes(s[last + 1]!)) s = [...s.slice(0, last + 1), 'e', ...s.slice(last + 1)]
  return [...all.slice(0, start), ...s].filter((word, i, line) => !(word === 'e' && line[i + 1] === 'seme' && line[i - 2] === 'e'))
}

/** Slips that have exactly one correction: a missing `li` or `e`, a question that does not ask. */
export const mend = (text: string) =>
  sentences(text.replace(/\b(pona|ike|toki|ken|a), (?!jan)/g, '$1. '))
    .map(({ words, end }) => mendOne(words, end.includes('?')).join(' ') + end)
    .join(' ')

export function sound(text: string, names: string[]) {
  const all = sentences(text)
  return (
    all.length > 0 &&
    all.length < 5 &&
    all.every(({ words, end }) => {
      if (!words.every((word) => known.has(word) || names.includes(word))) return false
      if (alone.test(words.join(' '))) return true
      const { s, speaker, verb } = parts(words)
      const li = s.indexOf('li')
      const next = (i: number) => s[i + 1]
      return (
        s[verb] !== undefined &&
        (speaker ? li < 0 : li > 0 || s[0] === 'o') &&
        !(speaker && ['jan', 'mi', 'sina'].includes(s[1]!)) &&
        // The partner owns nothing. It says so when it repeats the learner.
        s.every((word, i) => word !== 'mi' || !i || mayPrecedeMi.includes(s[i - 1]!)) &&
        !(['ala', 'mi', 'sina'].includes(s[li + 1]!) && li > 0) &&
        !joints.includes(s[0]!) &&
        s.every((word, i) => word !== next(i) && !(joints.includes(word) && (!next(i) || joints.includes(next(i)!)))) &&
        s.every((word, i) => word !== 'pi' || (s.length - i > 2 && !joints.includes(s[i + 2]!))) &&
        (li < 0 || !s.slice(0, li).includes('e')) &&
        !s.slice(speaker ? 0 : li).includes('en') &&
        !(acting.includes(s[verb]!) && next(verb) && !afterActing.includes(next(verb)!)) &&
        asks(s) === end.includes('?')
      )
    })
  )
}

const meaning = ({ word, meaning, detail }: (typeof vocabulary)[number]) => `${word}: ${[meaning, detail].flatMap((text) => (text ? [typeof text === 'string' ? text : text[0]] : [])).join('; ')}`

export const partner: Partner = {
  name: 'Toki Pona',
  guide: `Words:
${vocabulary.map(meaning).join('\n')}

How it works:
- Subject li verb e object: "jan li moku e kili". No li after mi or sina alone: "mi moku e kili". ona needs li: "ona li moku".
- Describing words follow: "waso lili" = small bird, "tomo sina" = your home. pi groups them: "jan pi toki pona".
- wile = want to, ken = can, kama = become, begin to. "mi wile moku". "mi kama sona e toki pona" = I am learning Toki Pona.
- tawa = go to, for. lon = in, at. tan = from, because of. kepeken = using. "mi tawa tomo". "mi lon poka telo" = I am next to the water.
- "kili li pona tawa mi" = I like fruit. "kili li moku pona" = fruit is good food.
- Yes or no: repeat the first verb with ala: "sina moku ala moku?", "ona li suli ala suli?", "sina wile ala wile lape?"
- Other questions have seme: "sina wile e seme?", "ona li lon seme?", "sina pilin ike tan seme?", "sina lukin e waso seme?"
- Time first: "tenpo pini la" = in the past, "tenpo kama la" = in the future, "tenpo suno ni la" = today, "tenpo pimeja" = night.
- jan pona = friend. telo suli = sea. tomo sona = school. ilo = tool, machine, computer. kalama musi = music. ma kasi = forest.`,
  examples: [
    ['toki! sina pilin seme?', 'Hello! How do you feel?', 'I feel good. How do you feel?', 'toki! mi pilin pona. sina pilin seme?'],
    ['mi jan Mika.', 'I am Mika.', 'Hello Mika! What do you like?', 'toki, jan Mika! seme li pona tawa sina?'],
    ['mi pali lon tomo mi.', 'I am working at home.', 'Good! What are you making?', 'pona! sina pali e seme?'],
    ['mi pilin ike.', 'I feel bad.', 'Oh no! Why do you feel bad?', 'ike a! sina pilin ike tan seme?'],
    ['jan pona mi li pana e lipu tawa mi.', 'My friend gave me a book.', 'Your friend is good. Is the book fun?', 'jan pona sina li pona. lipu li musi ala musi?'],
    ['soweli mi li lili. ona li wile ala lape.', 'My pet is small. It does not want to sleep.', 'It wants to play! Where does it sleep?', 'ona li wile musi! ona li lape lon seme?'],
    ['tenpo kama la mi tawa ma ante.', 'I will go to another country.', 'That is good. What do you want to see there?', 'ni li pona. sina wile lukin e seme lon ma ni?'],
    ['mi sona ala. sina ken ala ken toki e ni?', 'I do not know. Can you say this?', 'I can talk about many things. Do you want to talk about animals?', 'mi ken toki e ijo mute. sina wile ala wile toki e soweli?'],
    ['mi moku e pan.', 'I am eating bread.', 'Bread is good food. Do you also eat fruit?', 'pan li moku pona. sina moku ala moku e kili kin?'],
    ['mi wile lape. tawa pona!', 'I want to sleep. Goodbye!', 'Sleep well! Goodbye!', 'lape pona! tawa pona!'],
  ],
  mend,
  sound,
}
