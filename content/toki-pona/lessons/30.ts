import type { Quiz } from '../../../src/types'
import { build, express, form, meanings, phrase, read } from '../make'

const both: Quiz = {
  kind: 'quiz',
  title: 'kala',
  front: { signs: 'kala', form: 'both' },
  sayBack: 'kala',
  ask: ['Which of these is right?', 'Welches davon ist richtig?'],
  wrong: ['Not quite. You just read the second one.', 'Nicht ganz. Das zweite hast du gerade gelesen.'],
  options: [
    ['Only the first', 'Nur das erste'],
    ['Both', 'Beide'],
  ],
  right: 1,
  back: { signs: 'kala', form: 'both', big: ['You choose', 'Du wählst'], sub: ['The dictionary lets you pick your sign', 'Im Wörterbuch suchst du dir dein Zeichen aus'] },
}

export default [
  [
    form('sewi', ['A new sign for a word you know. The dot is above.', 'Ein neues Zeichen für ein Wort, das du kennst. Der Punkt ist oben.'], 'anpa', ['above', 'oben']),
    form('kala', ['This time it has eyes.', 'Diesmal hat es Augen.'], 'waso', ['fish', 'Fisch']),
    form('akesi', ['Two more legs than before.', 'Zwei Beine mehr als sonst.'], 'pipi', ['lizard', 'Eidechse']),
    form('uta', ['The dot is missing.', 'Der Punkt fehlt.'], 'poki', ['mouth', 'Mund']),
    form('namako', ['Like sin, with one more line.', 'Wie sin, mit einem Strich mehr.'], 'suno', ['spice', 'Gewürz']),
    both,
  ],
  [
    phrase('oko', ['Some people have a word of their own for this.', 'Manche haben dafür ein eigenes Wort.'], ['eye', 'Auge'], ['hand', 'Hand'], ['Others say lukin', 'Andere sagen dafür lukin']),
    phrase('lukin', ['And if someone never says oko?', 'Und wenn jemand nie oko sagt?'], ['to see, and eye', 'sehen und Auge'], ['only to see', 'nur sehen'], ['Then lukin means both', 'Dann heißt lukin beides']),
    phrase('ali', ['ale with another ending.', 'ale mit einem anderen Ende.'], ['all', 'alle'], ['not', 'nicht'], ['It is harder to mix up with ala', 'So verwechselt man es nicht so leicht mit ala']),
    build('ali li pona.', ['Everything is good.', 'Alles ist gut.'], 'ala oko'),
    phrase('namako', ['In the first book it is another word for sin.', 'Im ersten Buch ist es ein anderes Wort für sin.'], ['new, extra', 'neu, zusätzlich'], ['old, missing', 'alt, fehlend'], ['Today it is mostly spice or decoration', 'Heute meist: Gewürz oder Verzierung']),
    phrase('kin', ['In the first book it is another word for a.', 'Im ersten Buch ist es ein anderes Wort für a.'], ['it adds feeling', 'es betont etwas'], ['it asks something', 'es fragt etwas'], ['Today it is mostly also', 'Heute meist: auch']),
    meanings({ oko: ['eye', 'Auge'], ali: ['all', 'alle'], namako: ['spice', 'Gewürz'], kin: ['also', 'auch'] }),
  ],
  [
    phrase('soweli mute', ['Some only count one, two, many.', 'Manche zählen nur eins, zwei, viele.'], ['many animals', 'viele Tiere'], ['no animals', 'keine Tiere'], ['Even when there are only three', 'Auch wenn es nur drei sind']),
    phrase('mute tu', ['Others count exactly: mute is 20.', 'Andere zählen genau: mute ist 20.'], ['22', '22'], ['7', '7'], ['mute and tu: 20 + 2', 'mute und tu: 20 + 2']),
    phrase('ale', ['Now the largest number word.', 'Jetzt das größte Zahlwort.'], ['100', '100'], ['10', '10'], ['all, and also 100', 'alle, und auch 100']),
    phrase('mute luka wan', ['Add them up.', 'Zähl zusammen.'], ['26', '26'], ['8', '8'], ['20 + 5 + 1', '20 + 5 + 1']),
    express(['45', '45'], ['The largest number comes first.', 'Die größte Zahl steht vorn.'], 'mute mute luka', 'luka mute mute', ['20 + 20 + 5', '20 + 20 + 5']),
    build('ale mute tu', ['122', '122'], 'luka'),
    read('nasin mute li pona.', ['Many ways are good.', 'Viele Wege sind gut.'], 'nasin'),
  ],
]
