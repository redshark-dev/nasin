import type { Course, Part, Step, Text } from '../../src/types'
import { several, themes } from './themes'
import { vocabulary } from './words'

const SIGNS: Text = ['You know these signs now', 'Diese Gebärden kennst du jetzt']

const part = (id: string, title: Text, picture: string, learned?: string, can = SIGNS): Part => ({
  id,
  lesson: parseInt(id),
  part: /\d$/.test(id) ? undefined : id.charCodeAt(id.length - 1) - 96,
  title,
  picture,
  learned: learned ?? vocabulary.filter((entry) => entry.part === id).map((entry) => entry.word).join(' '),
  can,
})

const lessons = import.meta.glob<{ default: Step[][] }>('./lessons/*.ts')

const named = (files: Record<string, string>) => Object.fromEntries(Object.entries(files).map(([path, url]) => [/([^/]+)\.\w+$/.exec(path)![1]!, url]))

export const lukaPona: Course = {
  id: 'luka-pona',
  name: 'luka pona',
  lang: 'sgn-x-luka-pona',
  picture: 'luka-pona',
  titles: [
    ['First signs', 'Erste Gebärden'],
    ['First sentences', 'Erste Sätze'],
    ['The alphabet', 'Das Alphabet'],
    ['Animals and nature', 'Tiere und Natur'],
    ['Head and body', 'Kopf und Körper'],
    ['People', 'Leute'],
    ['What people do', 'Was Leute tun'],
    ['What things are like', 'Wie etwas ist'],
    ['Things', 'Dinge'],
    ['Where and when', 'Wo und wann'],
    ['Numbers and little words', 'Zahlen und kleine Wörter'],
  ],
  parts: [
    part('1a', ['You and I', 'Ich und du'], 'luka-pona'),
    part('1b', ['What people do', 'Was man tut'], 'mumu-lape'),
    part('1c', ['Good and bad', 'Gut und schlecht'], 'pilin'),
    part('2', ['First sentences', 'Erste Sätze'], 'toki', 'mi sina lape pali toki pona', ['You understand these sentences now', 'Diese Sätze verstehst du jetzt']),
    part('3a', ['A E I O U', 'A E I O U'], 'sitelen'),
    part('3b', ['J K L M N', 'J K L M N'], 'nimi'),
    part('3c', ['P S T W', 'P S T W'], 'lipu-nimi'),
    ...themes.map(([id, title, picture]) => part(id, title, picture)),
  ],
  words: vocabulary,
  practice: [{ exercise: 'review', sign: '' }],
  names: [],
  loadFind: async () => ({}),
  async load(id) {
    if (themes.some(([theme]) => theme === id)) return (await import('./make')).drill(vocabulary.filter((entry) => entry.part === id), several)
    const { default: steps } = await lessons[`./lessons/${id[0]}.ts`]!()
    return steps[id[1] ? id.charCodeAt(1) - 97 : 0]!
  },
  sounds: {},
  films: named(import.meta.glob<string>('./signs/*.mp4', { eager: true, query: '?url', import: 'default' })),
  // Small enough for the bundler to put into the main script, where they would slow down every start.
  stills: named(import.meta.glob<string>('./signs/*.jpg', { eager: true, query: '?url&no-inline', import: 'default' })),
}
