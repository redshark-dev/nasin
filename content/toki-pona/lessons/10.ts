import type { Quiz, Text } from '../../../src/types'
import { phrase, place, read } from '../make'

const asleep = ['mumu-lape', ['A deer sleeping under trees', 'Ein Reh schläft unter Bäumen']] as const
const awake = ['mumu', ['A deer listening in the forest', 'Ein Reh horcht im Wald']] as const
const bird = ['siju', ['A little sparrow on a branch', 'Ein kleiner Spatz auf einem Ast']] as const
const both = ['mumu-siju', ['The deer and the sparrow with a caterpillar', 'Das Reh und der Spatz mit einer Raupe']] as const

const animal: Quiz = {
  kind: 'quiz',
  title: ['A deer without a word for deer', 'Ein Reh ohne Wort für Reh'],
  front: { picture: 'mumu', alt: awake[1], word: 'soweli Mumu' },
  say: 'soweli',
  ask: ['Toki Pona has no word for deer. What does the story lose?', 'Toki Pona hat kein Wort für Reh. Was fehlt der Geschichte?'],
  wrong: ['Not quite. Would the story change with a cow?', 'Nicht ganz. Wäre die Geschichte mit einer Kuh anders?'],
  options: [['nothing important', 'nichts Wichtiges'], ['the whole meaning', 'der ganze Sinn']],
  right: 0,
  back: { small: 'soweli Mumu', big: ['Only what matters', 'Nur was zählt'], sub: ['A cow or a squirrel? You decide what you see', 'Eine Kuh oder ein Eichhörnchen? Du stellst es dir vor'] },
}

const line = (tok: string, means: Text, [picture, alt]: readonly [string, Text]) => read(tok, means, picture, alt)

export default [
  [
    line('soweli li lon ma kasi.', ['There was a deer in the forest.', 'Es war ein Reh im Wald.'], asleep),
    line('nimi ona li soweli Mumu.', ['Her name was Mumu.', 'Ihr Name war Mumu.'], asleep),
    line('soweli Mumu li lape pona.', ['Mumu was fast asleep.', 'Mumu schlief tief und fest.'], asleep),
    line('kasi li awen e lape ona.', ['Trees protected her sleep.', 'Bäume beschützten ihren Schlaf.'], asleep),
    line('kalama nasa suli li kama.', ['There came a strange loud noise.', 'Da kam ein lautes, seltsames Geräusch.'], awake),
    line('lape li weka tan soweli.', ['The deer woke up.', 'Das Reh wachte auf.'], awake),
    line('soweli li wile sona e kalama.', ['She wanted to know more about the noise.', 'Sie wollte mehr über das Geräusch wissen.'], awake),
    phrase('lape li weka tan soweli', ['Sleep went away from her. So?', 'Der Schlaf ging von ihr weg. Also?'], ['She woke up', 'Sie wachte auf'], ['She fell asleep', 'Sie schlief ein'], ['Toki Pona says it with what it has', 'Toki Pona sagt es mit dem, was es hat']),
  ],
  [
    line('waso lili suwi li kama.', ['There came a cute little sparrow.', 'Es kam ein süßer kleiner Spatz.'], bird),
    line('nimi ona li waso Siju.', ['His name was Siju.', 'Sein Name war Siju.'], bird),
    line('soweli li lukin e ona.', ['The deer looked at the sparrow.', 'Das Reh schaute den Spatz an.'], bird),
    line('soweli li kama sona e ni:', ['She learned this:', 'Sie fand heraus:'], bird),
    line('kalama wawa li tan waso ni.', ['The noise came from this bird.', 'Das Geräusch kam von diesem Vogel.'], bird),
    line('waso li wile moku.', ['The sparrow was hungry.', 'Der Spatz hatte Hunger.'], bird),
    line('wile ona li suli.', ['He was desperate.', 'Er war verzweifelt.'], bird),
    line('ona li kalama suli tan ni.', ['And so he cried out.', 'Deshalb schrie er laut.'], bird),
    phrase('waso li wile moku', ['wile before another word.', 'wile vor einem anderen Wort.'], ['The bird is hungry', 'Der Vogel hat Hunger'], ['The bird is full', 'Der Vogel ist satt'], ['wile moku: to want to eat', 'wile moku: essen wollen']),
  ],
  [
    line('ni li ike tawa soweli Mumu.', ['This saddened Mumu.', 'Das machte Mumu traurig.'], both),
    line('soweli li wile pona e waso.', ['The deer wanted to help the sparrow.', 'Das Reh wollte dem Spatz helfen.'], both),
    line('soweli li pana e pipi suli tawa ona.', ['She gave him a large caterpillar.', 'Sie gab ihm eine große Raupe.'], both),
    line('waso li moku e pipi.', ['The sparrow ate the caterpillar.', 'Der Spatz fraß die Raupe.'], both),
    line('ni li pona tawa ona.', ['This satisfied his hunger.', 'Das stillte seinen Hunger.'], both),
    animal,
    phrase('waso Siju', ['Which color are his feathers?', 'Welche Farbe haben seine Federn?'], ['The story does not say', 'Das sagt die Geschichte nicht'], ['brown', 'braun'], ['New details come only when they matter', 'Neue Details kommen erst, wenn sie zählen'], ['Not quite. Did you read a color?', 'Nicht ganz. Hast du eine Farbe gelesen?']),
    place('kama sona', ['Something unclear?', 'Etwas unklar?'], ['People in the community kama sona love to answer questions.', 'In der Community kama sona beantworten Leute gern deine Fragen.'], 'https://discord.gg/ChC6qtVsSE', 'kama sona'),
  ],
]
