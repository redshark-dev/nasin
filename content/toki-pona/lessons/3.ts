import type { Quiz, Step, Text } from '../../../src/types'
import { build, meanings } from '../make'

const LOOK: Text = ['Not quite. Look at the picture.', 'Nicht ganz. Schau auf das Bild.']

const living = (tok: string, alt: Text, ask: Text, options: Text[], right: number, sub: Text): Quiz => ({
  kind: 'quiz',
  title: tok,
  front: { picture: tok, alt, word: tok },
  say: tok,
  ask,
  wrong: LOOK,
  options,
  right,
  back: { signs: tok, small: tok, big: options[right]!, sub },
})

const scene = (picture: string, alt: Text, tok: string, ask: Text, options: Text[], right: number, big: Text, sub: Text, wrong = LOOK): Quiz => ({
  kind: 'quiz',
  title: tok,
  front: { picture, alt, word: tok },
  say: tok,
  ask,
  wrong,
  options,
  right,
  back: { signs: tok, small: tok, big, sub },
})

const eating: Text = ['A rabbit eating leaves', 'Ein Hase frisst Blätter']

const livingThings: Step[] = [
  living('soweli', ['A rabbit on grass', 'Ein Hase im Gras'], ['What could it mean?', 'Was könnte das heißen?'], [['plant', 'Pflanze'], ['animal', 'Tier']], 1, ['any land animal: cat, dog, mouse', 'jedes Landtier: Katze, Hund, Maus']),
  living('waso', ['A blue bird on a branch', 'Ein blauer Vogel auf einem Ast'], ['And this one?', 'Erinnerst du dich?'], [['bird', 'Vogel'], ['tree', 'Baum']], 0, ['pigeon, goose, owl', 'Taube, Gans, Eule']),
  living('pipi', ['A ladybug on a leaf', 'Ein Marienkäfer auf einem Blatt'], ['Small, with six legs.', 'Klein, mit sechs Beinen.'], [['bird', 'Vogel'], ['bug', 'Insekt']], 1, ['beetle, ant, butterfly', 'Käfer, Ameise, Schmetterling']),
  living('kasi', ['A flowering plant in a pot', 'Eine blühende Pflanze im Topf'], ['It grows and stays put.', 'Es wächst und läuft nicht weg.'], [['plant', 'Pflanze'], ['animal', 'Tier']], 0, ['tree, moss, cactus', 'Baum, Moos, Kaktus']),
  { kind: 'match', title: ['Four pictures', 'Vier Bilder'], tiles: ['soweli', 'waso', 'pipi', 'kasi'], ask: ['pipi', 'soweli', 'kasi', 'waso'] },
  { kind: 'match', title: ['Four signs', 'Vier Zeichen'], signs: true, tiles: ['kasi', 'pipi', 'waso', 'soweli'], ask: ['kasi', 'waso', 'soweli', 'pipi'] },
]

const firstSentences: Step[] = [
  scene('soweli-moku', eating, 'soweli li moku', ['What does it say?', 'Was steht hier?'], [['The animal sleeps', 'Das Tier schläft'], ['The animal eats', 'Das Tier frisst']], 1, ['The animal eats', 'Das Tier frisst'], ['li comes before what someone does', 'li steht vor dem, was jemand tut']),
  scene('soweli-moku', eating, 'soweli li moku e kasi', ['Now it gets longer.', 'Jetzt wird es länger.'], [['The animal eats a plant', 'Das Tier frisst eine Pflanze'], ['The plant eats an animal', 'Die Pflanze frisst ein Tier']], 0, ['The animal eats a plant', 'Das Tier frisst eine Pflanze'], ['e points to what gets eaten', 'e zeigt auf das, was gefressen wird']),
  {
    kind: 'quiz',
    title: 'lukin',
    front: { signs: 'lukin', word: 'lukin' },
    say: 'lukin',
    ask: ['An eye. What could it mean?', 'Ein Auge. Was könnte das heißen?'],
    wrong: ['Not quite. What does an eye do?', 'Nicht ganz. Was macht ein Auge?'],
    options: [['to see', 'sehen'], ['to eat', 'essen']],
    right: 0,
    back: { signs: 'lukin', small: 'lukin', big: ['to see', 'sehen'], size: 60, sub: ['also: to look at', 'auch: ansehen'] },
  },
  scene('waso-lukin', ['A bird looking at a ladybug', 'Ein Vogel sieht einen Marienkäfer an'], 'waso li lukin e pipi', ['Who sees whom?', 'Wer sieht wen?'], [['The bug sees a bird', 'Das Insekt sieht einen Vogel'], ['The bird sees a bug', 'Der Vogel sieht ein Insekt']], 1, ['The bird sees a bug', 'Der Vogel sieht ein Insekt'], ['First who, then li, then e', 'Erst wer, dann li, dann e'], ['Not quite. The one who sees comes first.', 'Nicht ganz. Wer sieht, steht zuerst.']),
  scene('waso-sona', ['A bird thinking of a plant', 'Ein Vogel denkt an eine Pflanze'], 'waso li sona e kasi', ['It has the plant in its head. What does sona mean?', 'Er hat die Pflanze im Kopf. Was heißt sona?'], [['to know', 'kennen, wissen'], ['to see', 'sehen']], 0, ['The bird knows the plant', 'Der Vogel kennt die Pflanze'], ['sona: to know', 'sona: kennen, wissen'], ['Not quite. The plant is not there.', 'Nicht ganz. Die Pflanze ist gar nicht da.']),
  build('soweli li lukin e pipi', ['The animal sees a bug', 'Das Tier sieht ein Insekt'], '', undefined, ['Your first long sentence', 'Dein erster langer Satz']),
]

const practice: Step[] = [
  meanings({ waso: ['bird', 'Vogel'], soweli: ['land animal', 'Landtier'], pipi: ['bug', 'Insekt'], kasi: ['plant', 'Pflanze'] }),
  meanings({ moku: ['to eat', 'essen'], lukin: ['to see', 'sehen'], sona: ['to know', 'wissen'] }, ['moku', 'lukin', 'sona', 'pipi']),
  {
    kind: 'quiz',
    title: 'waso li moku e pipi',
    front: { signs: 'waso li moku e pipi', word: 'waso li moku e pipi' },
    say: 'waso li moku e pipi',
    ask: ['One bug or many bugs?', 'Ein Insekt oder viele Insekten?'],
    wrong: ['Not quite. No word here tells you.', 'Nicht ganz. Kein Wort hier verrät es.'],
    options: [['only one', 'nur eins'], ['it could be both', 'beides ist möglich']],
    right: 1,
    back: { small: 'waso li moku e pipi', big: ['The bird eats bugs', 'Der Vogel frisst Insekten'], sub: ['No words for a, the or many. The situation tells you.', 'Kein ein, kein der, keine Mehrzahl. Das ergibt sich aus der Situation.'] },
  },
  build('soweli li sona e pipi.', ['The animal knows the bug.', 'Das Tier kennt den Käfer.'], 'waso'),
  build('pipi li moku e kasi.', ['The bug eats plants.', 'Der Käfer frisst die Pflanzen.'], 'soweli'),
  build('waso li lukin e kasi.', ['The bird sees plants.', 'Der Vogel sieht Pflanzen.'], 'moku'),
  build('waso li sona e soweli.', ['The bird knows the animal.', 'Der Vogel kennt das Tier.'], 'pipi'),
]

export default [livingThings, firstSentences, practice]
