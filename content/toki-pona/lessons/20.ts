import type { Quiz } from '../../../src/types'
import { build, meanings, phrase, word } from '../make'

const tense: Quiz = {
  kind: 'quiz',
  title: ['No tenses', 'Keine Zeitformen'],
  front: { signs: 'mi moku', word: 'mi moku' },
  say: 'mi moku',
  ask: ['I eat, I ate or I will eat?', 'Ich esse, ich aß oder ich werde essen?'],
  wrong: ['Not quite. No word here speaks of time.', 'Nicht ganz. Kein Wort hier verrät die Zeit.'],
  options: [['only: I eat', 'nur: Ich esse'], ['all 3 are possible', 'alle 3 sind möglich']],
  right: 1,
  back: { signs: 'mi moku', small: 'mi moku', big: ['The time stays open', 'Die Zeit bleibt offen'], sub: ['Say it only if it matters', 'Man sagt sie nur, wenn sie wichtig ist'] },
}

export default [
  [
    word('tenpo', ['A clock.', 'Eine Uhr.'], ['time', 'Zeit'], ['place', 'Ort'], ['time, moment, situation', 'Zeit, Moment, Situation']),
    word('suno', ['A circle with rays.', 'Ein Kreis mit Strahlen.'], ['sun', 'Sonne'], ['flower', 'Blume'], ['sun, light, day; bright', 'Sonne, Licht, Tag; hell']),
    word('mun', ['A crescent.', 'Eine Sichel.'], ['moon', 'Mond'], ['banana', 'Banane'], ['moon, star, month', 'Mond, Stern, Monat']),
    word('sike', ['A circle in a circle.', 'Ein Kreis im Kreis.'], ['round', 'rund'], ['square', 'eckig'], ['circle, ball; repeating, yearly', 'Kreis, Ball; wiederkehrend, jährlich']),
    meanings({ tenpo: ['time', 'Zeit'], sike: ['circle', 'Kreis'], mun: ['moon', 'Mond'], suno: ['sun', 'Sonne'] }),
    word('sin', ['Something is added on top.', 'Oben kommt etwas dazu.'], ['new', 'neu'], ['old', 'alt'], ['new, fresh; again', 'neu, frisch; noch einmal']),
    word('poka', ['A dot beside a box.', 'Ein Punkt neben einer Kiste.'], ['side', 'Seite'], ['inside', 'drinnen'], ['side, nearby', 'Seite, Nähe; nahe']),
    meanings({ sin: ['new', 'neu'], poka: ['side', 'Seite'] }, ['sin', 'poka', 'suno', 'mun']),
    tense,
  ],
  [
    phrase('lon tenpo kama', ['In the coming time.', 'In der kommenden Zeit.'], ['in the future', 'in der Zukunft'], ['in the past', 'in der Vergangenheit'], ['Time works like a place, with lon', 'Zeit funktioniert wie ein Ort, mit lon']),
    phrase('lon tenpo pini', ['In the finished time.', 'In der beendeten Zeit.'], ['in the past', 'in der Vergangenheit'], ['in the future', 'in der Zukunft'], ['pini: finished', 'pini: beendet']),
    phrase('lon tenpo ni', ['And in this time?', 'Und in dieser Zeit?'], ['now', 'jetzt'], ['never', 'nie'], ['ni: this', 'ni: dies']),
    phrase('soweli lili mi o kama suli lon tenpo kama!', ['A wish for a little cat.', 'Ein Wunsch für eine kleine Katze.'], ['May my little cat grow big one day!', 'Möge meine kleine Katze einmal groß werden!'], ['My cat was big once', 'Meine Katze war einmal groß'], ['The time stands at the end', 'Die Zeit steht am Ende']),
    phrase('ma Loma li ma suli lon tenpo weka', ['weka: far away.', 'weka: weit weg.'], ['Rome was a big empire long ago', 'Rom war vor langer Zeit ein großes Reich'], ['Rome will be a big city', 'Rom wird eine große Stadt'], ['tenpo weka: long ago or far ahead', 'tenpo weka: lange her oder weit voraus']),
    phrase('mi pali e ni lon tenpo kama poka', ['The future, but near.', 'Die Zukunft, aber nahe.'], ['I will work on this soon', 'Ich arbeite bald daran'], ['I worked on this yesterday', 'Ich habe gestern daran gearbeitet'], ['tenpo kama poka: soon', 'tenpo kama poka: bald']),
    build('kasi li moku e suno.', ['Plants photosynthesise.', 'Pflanzen betreiben Photosynthese.'], 'o'),
    build('mun li tawa lon sike.', ['The Moon moves along an ellipse.', 'Der Mond läuft entlang einer Ellipse.'], 'suno', ['mun li tawa sike.']),
    build('ona li lon poka sina.', ['They are by your side.', 'Sie sind an deiner Seite.'], 'e'),
  ],
  [
    word('la', ['A curve that sets off the scene.', 'Ein Bogen, der die Szene abgrenzt.'], ['as for', 'was … angeht'], ['because of', 'wegen'], ['What stands before la sets the scene', 'Was vor la steht, gibt den Rahmen']),
    phrase('tenpo pini la', ['A time, then la.', 'Eine Zeit, dann la.'], ['in the past, …', 'früher …'], ['tomorrow, …', 'morgen …'], ['With la, the time moves to the front', 'Mit la rückt die Zeit nach vorn']),
    phrase('tenpo suno kama la', ['The coming day.', 'Der kommende Tag.'], ['tomorrow, …', 'morgen …'], ['yesterday, …', 'gestern …'], ['tenpo suno: day', 'tenpo suno: Tag']),
    phrase('tenpo la', ['Just some time.', 'Einfach irgendeine Zeit.'], ['sometimes, …', 'manchmal …'], ['always, …', 'immer …'], ['And open la: to begin with, …', 'Und open la: am Anfang …']),
    phrase('ken la', ['ken: possible.', 'ken: möglich.'], ['maybe, …', 'vielleicht …'], ['never, …', 'nie …'], ['Not only time can stand before la', 'Nicht nur Zeit kann vor la stehen']),
    phrase('lipu la', ['A book before la.', 'Ein Buch vor la.'], ['as for the book, …', 'was das Buch angeht, …'], ['inside the book, …', 'im Buch …'], ['la names what you talk about', 'la nennt, worum es geht']),
    phrase('sin la mi wile toki e ni:', ['sin: again.', 'sin: noch einmal.'], ['Once again, I want to say this:', 'Noch einmal, ich will das sagen:'], ['I want to say something new:', 'Ich will etwas Neues sagen:'], ['sin la: once again', 'sin la: noch einmal']),
    meanings({ la: ['as for', 'was … angeht'], tenpo: ['time', 'Zeit'], sin: ['new', 'neu'], poka: ['side', 'Seite'] }),
    build('tenpo pini la mi lili.', ['I used to be a child.', 'Früher war ich ein Kind.'], 'li'),
    build('musi la waso li toki sama jan.', ['Funnily enough, the bird speaks like a person.', 'Lustigerweise spricht der Vogel wie ein Mensch.'], 'e'),
  ],
  [
    phrase('suno li pini', ['The sun ends.', 'Die Sonne endet.'], ['The sun sets', 'Die Sonne geht unter'], ['The sun is new', 'Die Sonne ist neu'], ['Remember this one for the next card', 'Merk dir das für die nächste Karte']),
    phrase('suno li pini la, mi lape', ['2 sentences, joined by la.', '2 Sätze, verbunden mit la.'], ['When the sun sets, I sleep', 'Wenn die Sonne untergeht, schlafe ich'], ['I sleep until the sun rises', 'Ich schlafe, bis die Sonne aufgeht'], ['Before la: if or when. After it: then.', 'Vor la: wenn. Danach: dann.']),
    build('kon li lete la, pipi li weka.', ['When it is cold, bugs disappear.', 'Wenn es kalt ist, verschwinden Käfer.'], 'seme'),
    build('sina wile la, sina ken.', ['You may if you want.', 'Du kannst, wenn du willst.'], 'kon'),
    build('ken la ona o lape.', ['Perhaps, she should sleep.', 'Vielleicht sollte sie schlafen.'], 'li'),
    build('pona la utala li pini.', ['Thankfully, the war has ended.', 'Zum Glück ist der Krieg vorbei.'], 'jo'),
    build('seli la o pakala e kiwen.', ['In case of fire, break glass.', 'Bei Feuer Scheibe einschlagen.'], 'li'),
    build('mi la len ni li pona.', ['In my opinion, these clothes are nice.', 'Ich finde diese Kleidung schön.'], 'o'),
    build('lon la nasin ante li ken.', ['Actually, other methods are possible.', 'Tatsächlich sind andere Methoden möglich.'], 'e'),
    build('awen la o weka tan tomo mi.', ['Nevertheless, get out of my house.', 'Verschwinde trotzdem aus meinem Haus.'], 'e'),
  ],
]
