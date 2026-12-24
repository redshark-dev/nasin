import type { Course, Part, Step, Text } from '../../src/types'
import { vocabulary } from './words'

const WORDS: Text = ['You know these words now', 'Diese Wörter kennst du jetzt']

const part = (id: string, title: Text, picture: string, can = WORDS): Part => ({
  id,
  lesson: Number(id[0]),
  part: id.charCodeAt(1) - 96,
  title,
  picture,
  learned: vocabulary.filter((entry) => entry.part === id).map((entry) => entry.word).join(' '),
  can,
})

const lessons = import.meta.glob<{ default: Step[][] }>('./lessons/*.ts')

export const kokanu: Course = {
  id: 'kokanu',
  name: 'Kokanu',
  lang: 'art-x-kokanu',
  picture: 'kokanu',
  titles: [
    ['First sentences', 'Erste Sätze'],
    ['Big and small', 'Groß und klein'],
    ['Please!', 'Bitte!'],
  ],
  parts: [
    part('1a', ['Animals', 'Tiere'], 'waso'),
    part('1b', ['I eat', 'Ich esse'], 'moku'),
    part('1c', ['What I like', 'Was ich mag'], 'kuwosi'),
    part('2a', ['Big and small', 'Groß und klein'], 'suli'),
    part('2b', ['What it is', 'Was es ist'], 'mumu-lape'),
    part('2c', ['Saying no', 'Nein sagen'], 'ala'),
    part('3a', ['Asking for things', 'Um etwas bitten'], 'ni'),
    part('3b', ['Questions', 'Fragen'], 'seme'),
  ],
  words: vocabulary,
  practice: [{ exercise: 'review', sign: '' }],
  names: [],
  loadFind: async () => ({}),
  async load(id) {
    const { default: steps } = await lessons[`./lessons/${id[0]}.ts`]!()
    return steps[id.charCodeAt(1) - 97]!
  },
  sounds: {},
}
